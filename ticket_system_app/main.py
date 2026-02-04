from fastapi import FastAPI
from fastapi.responses import JSONResponse

from models import Base
from routers.tickets import ticket_router
from routers.projects import project_router
from routers.category import category_router
from routers.sub_category import subcategory_router
from routers.channels import channel_router
from routers.subchannels import subchannel_router
from routers.services import serviecs_router
from routers.users import user_router
from fastapi.middleware.cors import CORSMiddleware
import uvicorn  
import settings
from db import engine,SessionLocal
from auth import user_login, user_logout
from fastapi import Request
from schemas.login_schema import LoginSchema



app = FastAPI(title="Ticket System API", version="1.0.0")

Base.metadata.create_all(bind=engine)
app.include_router(ticket_router, prefix="/tickets", tags=["Tickets"])
app.include_router(project_router, prefix="/projects", tags=["Projects"])
app.include_router(user_router, prefix="/users", tags=["Users"])
app.include_router(channel_router, prefix="/channels", tags=["Channels"])
app.include_router(subcategory_router, prefix="/sub_category", tags=["SubCategory"])
app.include_router(subchannel_router, prefix="/sub_channel", tags=["SubChannels"])
app.include_router(category_router, prefix="/category", tags=["Category"])
app.include_router(serviecs_router, prefix="/services", tags=["Services"])
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# write the user login and authentication here url mapping also
@app.post("/login")
def login(request: Request, login_data: LoginSchema):
    db = SessionLocal()
    token = user_login(db, login_data.username, login_data.password)
    if token:
        request.state.user = token
        print("sucessss")
        return JSONResponse(
                status_code=200,
                content={
                    "access_token": token,
                    "token_type": "bearer"
                }
            )
    else:
        return {"error": "Invalid username or password"}
@app.post("/logout")
def logout():
    # write the logout function here
    
    return user_logout()


        
    
    
if __name__ == "__main__":
    uvicorn.run(app, host="localhost", port=8000)
    