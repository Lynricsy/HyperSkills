"""Ingest service running on FastAPI 0.165.0 with uvicorn --workers 4.

The backing Postgres pool allows 20 total sessions across the deployment (5 per
worker). Two production bugs were reported this week:
1. Under load, Postgres hits 'too many clients' even though both ingest routes
   limit get_db concurrency to 5.
2. Client uploads of 5 MiB to POST /uploads fail with HTTP 413 even though the
   upload route allows 25 MiB, while chunked payloads to POST /webhooks bypass
   the 1 MiB cap, and /uploads needs to cap multipart forms to 20 text fields,
   2 files, and 4 KiB per text field.
"""

from typing import Annotated

from fastapi import APIRouter, Depends, FastAPI, File, Form, Header, HTTPException, Request, UploadFile

app = FastAPI(max_body_size=1024 * 1024)  # 1 MiB default


@app.middleware("http")
async def audit_body_hash(request: Request, call_next):
    # Reads raw body before routing for every request
    raw = await request.body()
    request.state.body_bytes = len(raw)
    return await call_next(request)


def get_db():
    session = object()
    try:
        yield session
    finally:
        pass


def check_content_length(content_length: Annotated[int | None, Header()] = None) -> None:
    if content_length is not None and content_length > 1024 * 1024:
        raise HTTPException(status_code=413, detail="Payload too large")


router = APIRouter(prefix="/ingest")


@router.post("/orders")
def ingest_orders(
    payload: dict,
    db: Annotated[object, Depends(get_db, max_concurrency=5)],
):
    return {"ok": True, "kind": "orders"}


@router.post("/refunds")
def ingest_refunds(
    payload: dict,
    db: Annotated[object, Depends(get_db, max_concurrency=5)],
):
    return {"ok": True, "kind": "refunds"}


app.include_router(router)


@app.post("/uploads", max_body_size=25 * 1024 * 1024)
async def upload_bundle(
    note: Annotated[str, Form()],
    files: Annotated[list[UploadFile], File()],
):
    return {"note_len": len(note), "files": len(files)}


@app.post("/webhooks", dependencies=[Depends(check_content_length)])
async def receive_webhook(request: Request):
    data = await request.body()
    return {"received": len(data)}
