import json
import sqlite3
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional

from schemas import AnalysisSession, UserPublic

DB_PATH = Path(__file__).resolve().parent / "pinkribbon.db"


class SQLiteStorage:
    """Persistent SQLite storage for users and analysis sessions."""

    def __init__(self, db_path: Path = DB_PATH) -> None:
        self.db_path = db_path
        self._init_db()

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn

    def _init_db(self) -> None:
        with self._connect() as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    email TEXT UNIQUE NOT NULL,
                    password_hash TEXT NOT NULL,
                    created_at TEXT NOT NULL
                )
                """
            )
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS analysis_sessions (
                    id TEXT PRIMARY KEY,
                    user_id TEXT,
                    type TEXT NOT NULL,
                    uploaded_file TEXT NOT NULL,
                    uploaded_at TEXT NOT NULL,
                    analysis_result TEXT NOT NULL
                )
                """
            )
            # Safe migration for pre-existing tables without user_id column
            cols = [r["name"] for r in conn.execute("PRAGMA table_info(analysis_sessions)").fetchall()]
            if "user_id" not in cols:
                conn.execute("ALTER TABLE analysis_sessions ADD COLUMN user_id TEXT")
            conn.commit()

    # ---- User CRUD ----
    def create_user(self, name: str, email: str, password_hash: str) -> UserPublic:
        user_id = str(uuid.uuid4())
        created_at = datetime.now(timezone.utc)
        normalized_email = email.strip().lower()
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO users (id, name, email, password_hash, created_at)
                VALUES (?, ?, ?, ?, ?)
                """,
                (user_id, name.strip(), normalized_email, password_hash, created_at.isoformat()),
            )
            conn.commit()
        return UserPublic(
            id=user_id,
            name=name.strip(),
            email=normalized_email,
            createdAt=created_at,
        )

    def get_user_with_hash_by_email(self, email: str) -> Optional[tuple[UserPublic, str]]:
        with self._connect() as conn:
            row = conn.execute(
                "SELECT * FROM users WHERE email = ?", (email.strip().lower(),)
            ).fetchone()
        if not row:
            return None
        user = UserPublic(
            id=row["id"],
            name=row["name"],
            email=row["email"],
            createdAt=datetime.fromisoformat(row["created_at"]),
        )
        return user, row["password_hash"]

    def get_user_by_id(self, user_id: str) -> Optional[UserPublic]:
        with self._connect() as conn:
            row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        if not row:
            return None
        return UserPublic(
            id=row["id"],
            name=row["name"],
            email=row["email"],
            createdAt=datetime.fromisoformat(row["created_at"]),
        )

    # ---- Analysis Session CRUD ----
    def create_session(
        self,
        session_type: str,
        uploaded_file: str,
        analysis_result: dict,
        user_id: Optional[str] = None,
        uploaded_at: Optional[datetime] = None,
    ) -> AnalysisSession:
        session_id = str(uuid.uuid4())
        ts = uploaded_at or datetime.now(timezone.utc)
        payload = {
            "id": session_id,
            "userId": user_id,
            "type": session_type,
            "uploadedFile": uploaded_file,
            "uploadedAt": ts.isoformat(),
            "analysisResult": analysis_result,
        }
        session = AnalysisSession.model_validate(payload)
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO analysis_sessions (id, user_id, type, uploaded_file, uploaded_at, analysis_result)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    session.id,
                    session.userId,
                    session.type,
                    session.uploadedFile,
                    session.uploadedAt.isoformat(),
                    session.analysisResult.model_dump_json(),
                ),
            )
            conn.commit()
        return session

    def get_session(self, session_id: str, user_id: Optional[str] = None) -> Optional[AnalysisSession]:
        with self._connect() as conn:
            row = conn.execute(
                "SELECT * FROM analysis_sessions WHERE id = ?", (session_id,)
            ).fetchone()
        if not row:
            return None
        owner_id = row["user_id"]
        if owner_id is not None and owner_id != user_id:
            return None
        return AnalysisSession.model_validate(
            {
                "id": row["id"],
                "userId": owner_id,
                "type": row["type"],
                "uploadedFile": row["uploaded_file"],
                "uploadedAt": row["uploaded_at"],
                "analysisResult": json.loads(row["analysis_result"]),
            }
        )

    def get_all_sessions(self, user_id: Optional[str] = None) -> list[AnalysisSession]:
        with self._connect() as conn:
            if user_id:
                rows = conn.execute(
                    "SELECT * FROM analysis_sessions WHERE user_id = ? OR user_id IS NULL ORDER BY uploaded_at DESC",
                    (user_id,),
                ).fetchall()
            else:
                rows = conn.execute(
                    "SELECT * FROM analysis_sessions WHERE user_id IS NULL ORDER BY uploaded_at DESC"
                ).fetchall()
        sessions: list[AnalysisSession] = []
        for row in rows:
            sessions.append(
                AnalysisSession.model_validate(
                    {
                        "id": row["id"],
                        "userId": row["user_id"],
                        "type": row["type"],
                        "uploadedFile": row["uploaded_file"],
                        "uploadedAt": row["uploaded_at"],
                        "analysisResult": json.loads(row["analysis_result"]),
                    }
                )
            )
        return sessions

    def claim_guest_sessions(self, session_ids: list[str], user_id: str) -> int:
        """Assign unowned guest sessions to a newly signed-in or registered user."""
        clean_ids = [sid for sid in session_ids if isinstance(sid, str) and sid.strip()]
        if not clean_ids:
            return 0
        placeholders = ",".join("?" for _ in clean_ids)
        with self._connect() as conn:
            cursor = conn.execute(
                f"UPDATE analysis_sessions SET user_id = ? WHERE user_id IS NULL AND id IN ({placeholders})",
                [user_id, *clean_ids],
            )
            conn.commit()
            return cursor.rowcount

    def delete_session(self, session_id: str, user_id: Optional[str] = None) -> bool:
        session = self.get_session(session_id, user_id=user_id)
        if not session:
            return False
        with self._connect() as conn:
            cursor = conn.execute(
                "DELETE FROM analysis_sessions WHERE id = ?", (session_id,)
            )
            conn.commit()
            return cursor.rowcount > 0


storage = SQLiteStorage()
