import { User } from "../user/use.model";

const success = async (email: string) => {
  const updateUser = await User.updateOne(
    {
      email,
    },
    {
      isPremium: true,
    }
  );

  return {
    status: "successfully",
    message: "payment successfully added",
  };
};

export const PaymentService = {
  success,
};
