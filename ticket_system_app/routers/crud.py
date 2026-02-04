# write the CRUD operations here for ticket system
from sqlalchemy.orm import Session
from models import Ticket,ProjectName,ChannelType,SubChannel,ServiceType
from schemas.ticket import TicketCreate, TicketUpdate
import uuid

def create_ticket(db: Session, ticket: TicketCreate) -> Ticket:
    generate_ticket = str(uuid.uuid4()).split('-')[0].upper()
    ticketNumber = f"TCK-{generate_ticket}T"
    assigned_to = "unassigned"
    created_by = "system"
    title= "ticketing system"
    print("yyyyyyyyy",ticket,ticketNumber)
    db_ticket = Ticket(
        title=title,
        description=ticket.description,
        status=ticket.status,
        project=ticket.project,
        service_type=ticket.service_type,
        channel_type=ticket.channel_type,
        sub_channel=ticket.sub_channel,
        priority=ticket.priority,
        userPhonenumber=ticket.userPhonenumber,
        tickerAttachements=ticket.tickerAttachements,
        ticketNumber=ticketNumber,
        assigned_to=assigned_to,
        created_by=created_by
    )
    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)
    return db_ticket

def get_ticket(db: Session, ticket_id: int) -> Ticket | None:
    
    ticket_name = db.query(Ticket).filter(Ticket.id == ticket_id).first() #db.query(Ticket).join(ProjectName, Ticket.project == ProjectName.id).all()
    print("db_tickets",ticket_name,type(ticket_name))
    # for ticket_name in db_tickets:
    project = db.query(ProjectName).filter(ProjectName.id == ticket_name.project).first()
    if project:
        ticket_name.project = project.name
    else:
        ticket_name.project = "Unknown Project"
    channel_type = db.query(ChannelType).filter(ChannelType.id == ticket_name.channel_type).first()
    if channel_type:
        ticket_name.channel_type = channel_type.name
    else:
        ticket_name.channel_type = "Unknown ChannelType"
    sub_channel = db.query(SubChannel).filter(SubChannel.id == ticket_name.sub_channel).first()
    if sub_channel:
        ticket_name.sub_channel = sub_channel.name
    else:
        ticket_name.sub_channel = "Unknown SubChannel"
    service_type = db.query(ServiceType).filter(ServiceType.id == ticket_name.service_type).first()
    if service_type:
        ticket_name.service_type = service_type.name
    else:
        ticket_name.service_type = "Unknown ServiceType"
    
    
    return ticket_name

def get_tickets(db: Session, skip: int = 0, limit: int = 100) -> list[Ticket]:

    db_tickets = db.query(Ticket).join(ProjectName, Ticket.project == ProjectName.id).all()
    print("db_tickets",db_tickets,type(db_tickets))
    for ticket_name in db_tickets:
        project = db.query(ProjectName).filter(ProjectName.id == ticket_name.project).first()
        if project:
            ticket_name.project = project.name
        else:
            ticket_name.project = "Unknown Project"
        channel_type = db.query(ChannelType).filter(ChannelType.id == ticket_name.channel_type).first()
        if channel_type:
            ticket_name.channel_type = channel_type.name
        else:
            ticket_name.channel_type = "Unknown ChannelType"
        sub_channel = db.query(SubChannel).filter(SubChannel.id == ticket_name.sub_channel).first()
        if sub_channel:
            ticket_name.sub_channel = sub_channel.name
        else:
            ticket_name.sub_channel = "Unknown SubChannel"
        service_type = db.query(ServiceType).filter(ServiceType.id == ticket_name.service_type).first()
        if service_type:
            ticket_name.service_type = service_type.name
        else:
            ticket_name.service_type = "Unknown ServiceType"
    return db_tickets


def update_ticket(db: Session, ticket_id: int, ticket: TicketUpdate) -> Ticket:
    db_ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if db_ticket:
        db_ticket.title = ticket.title
        db_ticket.description = ticket.description
        db_ticket.status = ticket.status
        db.commit()
        db.refresh(db_ticket)
    return db_ticket

def delete_ticket(db: Session, ticket_id: int) -> None:
    db_ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if db_ticket:
        db.delete(db_ticket)
        db.commit()
    return  None        
