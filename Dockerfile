FROM node

ENV MONGO_DB_USERNAME=admin \
    MONGO_DB_PASSWORD=qwerty

RUN mkdir -p /MINDMATE

WORKDIR /MINDMATE

COPY . /MINDMATE

RUN npm install

CMD ["npm", "start"]
