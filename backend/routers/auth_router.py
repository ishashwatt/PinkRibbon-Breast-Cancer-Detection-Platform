"""Authentication routes: register, login, and current-user profile."""

import sqlite3
from fastapi import APIRouter, Depends, HTTPException, status

from auth import create_access_token, get_current_user, hash_password, verify_password
from schemas import AuthResponse, UserCreate, UserLogin, UserPublic
from storage import storage

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register(payload: UserCreate):
    if "@" not in payload.email or "." not in payload.email:
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")

    existing = storage.get_user_with_hash_by_email(payload.email)
    if existing:
        raise HTTPException(status_code=409, detail="An account with this email already exists.")

    try:
        user = storage.create_user(
            name=payload.name,
            email=payload.email,
            password_hash=hash_password(payload.password),
        )
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=409, detail="An account with this email already exists.")

    if payload.guestSessionIds:
        storage.claim_guest_sessions(payload.guestSessionIds, user.id)

    token = create_access_token(user.id)
    return AuthResponse(token=token, user=user)


@router.post("/login", response_model=AuthResponse)
def login(payload: UserLogin):
    found = storage.get_user_with_hash_by_email(payload.email)
    if not found:
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    user, pw_hash = found
    if not verify_password(payload.password, pw_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    if payload.guestSessionIds:
        storage.claim_guest_sessions(payload.guestSessionIds, user.id)

    token = create_access_token(user.id)
    return AuthResponse(token=token, user=user)


@router.get("/me", response_model=UserPublic)
def me(current_user: UserPublic = Depends(get_current_user)):
    return current_user
