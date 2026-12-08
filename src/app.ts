
import express, {
  type Application,
  type Request,
  type Response,
} from "express";



import { userRouter } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import cors from "cors"

const app: Application = express();

import logger from "./middleware/logger";
import globalErrorHandler from "./middleware/globalErrorHandler";


const corsOptions = {
  origin: ['http://localhost:3000'],
  optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
 

app.use("/api/v1/users", userRouter);
app.use("/api/v1/auth",authRoute)
app.use("/api/v1/profiles", profileRoute);



app.get("/", (req: Request, res: Response) => {
  // console.log(req);
  // res.send("This is root route")
  res.status(200).json({
    success: true,
    Message: "This is root route",
    author: "PH",
  });
});


// Global Error Handling Middleware
app.use(globalErrorHandler);


export default app;