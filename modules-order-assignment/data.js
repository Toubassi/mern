import dayjs from "dayjs";

const today = dayjs();

const order = {
  id: 101,
  createdAt: today,
  items: [
    { name: "Keyboard", price: 35, quantity: 1 },
    { name: "Mouse", price: 20, quantity: 2 },
  ],
};

export default order;
