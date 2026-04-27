# BASE IMAGE
FROM python:3.13-slim 

# Update all linux packages (just to show how could you do)
RUN apt-get update && apt-get install -y \
     curl \
     && rm -rf /var/lib/apt/lists/*
    # removing cached installation files

# It's just like `cd /app/backend`, now  ./ => /app/backend
WORKDIR /app/backend

# Copy from backend/requirements.txt and paste it here (app/backend)
COPY backend/requirements.txt .

# Install python dependencies 
RUN pip install -r requirements.txt

# --- up until this point the only file in our system is requirements.txt  --- #

# copy everything from the backend folder and past in (app/backend)
# COPY backend/ .

# But it's better have a granular control of what is passed to the container, otherwise you could have a hard time waiting 2h for your image to build
COPY backend/main.py .

# Command that will actually run the service
CMD ["fastapi", "run", "main.py"]

