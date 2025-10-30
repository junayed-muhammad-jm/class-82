import { Request, Response } from "express";
import { User } from "./use.model.js";

import { encryptPassword } from "../../utils/password";
import { sslCommarze } from "../../utils/sslcommarze/sslcommaze.js";

const createUser = async (req: Request, res: Response) => {
  const createUser = await User.insertOne({
    ...req.body,
    password: await encryptPassword(req.body.password),
  });


  const payment = await sslCommarze({
    name: createUser.name,
    email: createUser.email,
  });


  return {
    user: createUser,
    payment: {
      status: payment.status,
      GatewayPageURL: payment.GatewayPageURL,
    },
  };
};
export const UserServices = {
  createUser,
};
