import express from "express";
import { prisma } from "./db.js";

const app = express();
app.use(express.json());

app.get(`/`, (req, res) => {
  res.send(`서버 온`);
});

app.get(`/teams`, async (req, res) => {
  const teams = await prisma.teams.findMany();
  return res.json({
    data: teams,
    meta: {
      message: `팀 조회됨`,
      success: true,
    },
  });
});

app.post(`/team`, async (req, res) => {
  const { name } = req.body;
  await prisma.teams.create({ data: { name } });
  res.set(`content-type`, `application/json; charset=utf-8`);
  return res.json({
    data: `팀이 생성되었습니다.`,
    meta: {
      message: `팀 생성됨`,
      success: true,
    },
  });
});

app.get(`/atts`, async (req, res) => {
  const atts = await prisma.attendances.findMany();
  return res.json({
    data: atts,
    meta: {
      message: `참석자 조회됨`,
      success: true,
    },
  });
});

app.get(`/atts/:id`, async (req, res) => {
  const id = +req.params;
  const atts = await prisma.attendances.findMany({ where: { id } });
  return res.json({
    data: atts,
    meta: {
      message: `참석자 조회됨`,
      success: true,
    },
  });
});

app.post(`/att`, async (req, res) => {
  const { name, phone, teamId } = req.body;
  await prisma.attendances.create({
    data: { name, phone, teamId },
  });
  res.set(`content-type`, `application/json; charset=utf-8`);
  res.json({
    data: `참석자가 생성되었습니다.`,
    meta: { message: `참석자 생성됨`, success: true },
  });
});

app.listen(3000, (req, res) => {
  console.log(`헬로우`);
});
