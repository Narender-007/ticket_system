# how to write routers in fastapi   
from fastapi import APIRouter, HTTPException, Depends
from typing import List
from models import Ticket
from schemas.ticket import TicketCreate, TicketUpdate
from db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from routers.crud import create_ticket, get_ticket, get_tickets, update_ticket, delete_ticket
from fastapi.responses import JSONResponse
from auth import login_required
from fastapi import Request
from schemas.users_schema import User




# ticket_router = APIRouter(dependencies=[Depends(login_required)])
ticket_router = APIRouter(dependencies=[Depends(login_required)])




@ticket_router.post("/")
def create_new_ticket(ticket: TicketCreate, db: Session = Depends(get_db)):
    try:
        db_ticket = create_ticket(db=db, ticket=ticket)
        return db_ticket
    except Exception as e:
        print("helooo", str(e))
        rerutnErrror = str(e)
        return rerutnErrror


@ticket_router.get("/{ticket_id}")
def read_ticket(ticket_id: int, db: Session = Depends(get_db)):
    db_ticket = get_ticket(db=db, ticket_id=ticket_id)
    if db_ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")
    return db_ticket


@ticket_router.get("/")
def read_tickets(db: Session = Depends(get_db)):
    db_ticket = get_tickets(db=db)
    if db_ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")
    
    
    return db_ticket



# @ticket_router.get("/")
# def read_tickets(
#     db: Session = Depends(get_db),
#     current_user: User = Depends(login_required)
# ):
#     db_ticket = get_tickets(db=db)
#     return {
#         "user": current_user.username,
#         "tickets": db_ticket
#     }
	
# Response body
# Download
# {
#   "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJtYW51In0.BD0k5VZtlaSr_iflvU5KOoa0uR3noqbyEq7WslTV2f4",
#   "token_type": "bearer"



@ticket_router.put("/{ticket_id}")
def update_existing_ticket(ticket_id: int, ticket: TicketUpdate, db: Session = Depends(get_db)):
    db_ticket = get_ticket(db=db, ticket_id=ticket_id)
    if db_ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")
    updated_ticket = update_ticket(db=db, ticket_id=ticket_id, ticket=ticket)
    return updated_ticket

@ticket_router.delete("/{ticket_id}")
def delete_existing_ticket(ticket_id: int, db: Session = Depends(get_db)):
    db_ticket = get_ticket(db=db, ticket_id=ticket_id)
    if db_ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")
    delete_ticket(db=db, ticket_id=ticket_id)
    return JSONResponse(content={"detail": "Ticket deleted"})