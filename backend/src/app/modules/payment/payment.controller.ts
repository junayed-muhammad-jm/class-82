import { NextFunction, Request, Response } from "express";

import httpStatus from "http-status-codes";
import { catsAsync } from "../../utils/catcAsync";
import { PaymentService } from "./payment.service";

const success = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const email = req.query.email;

    const updateUserInfo = await PaymentService.success(email as string);

    res.status(httpStatus.OK).json(updateUserInfo);
  }
);

export const PaymentController = {
  success,
};
