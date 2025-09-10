import { Router } from "express";

const router = Router();

router.get("/", getUsers);
router.post("/", createUser);

export default router;

export function getUsers() {
    throw new Error("Function not implemented.");
}
export function createUser(name: any, email: any) {
    throw new Error("Function not implemented.");
}

