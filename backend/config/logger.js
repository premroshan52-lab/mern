import winston from "winston";
import fs from "fs";

if (!fs.existsSync("logs")) {
    fs.mkdirSync("logs");
}

const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        new winston.transports.File({
            filename: "logs/error.log",
            level: "error",
            maxsize: 5000000,
            maxFiles: 3
        }),

        new winston.transports.File({
            filename: "logs/activity.log",
            maxsize: 5000000,
            maxFiles: 3
        }),

        new winston.transports.Console({
            format: winston.format.simple()
        })
    ]
});

export default logger;