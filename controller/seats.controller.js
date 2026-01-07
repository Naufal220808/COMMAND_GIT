import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const addSeats = async (req, res) => {
  const { rowNum, seatNum, status, eventID } = req.body;
  try {
    const Add = await prisma.seat.create({
      data: {
        rowNum: rowNum,
        seatNum: seatNum,
        status: status,
        event: {
          connect: { eventID },
        },
      },
    });
    res.status(200).json({
      msg: "Seats succesfully added",
      Info: Add,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({ msg: error.message });
  }
};

export const findAdd = async (req, res) => {
  const getEventId = await prisma.seat.findUnique({
    where: {
      eventID: Number(req.params.id),
    },
  });
  if (!getEventId) {
    try {
      let { eventID, rowNum, seatNum, status } = req.body;
      eventID = getEventId.eventID;
      const result = await prisma.seat.create({
        data: {
          rowNum: rowNum,
          seatNum: seatNum,
          status: status || true,
          event: {
            connect: {
              eventID: eventID,
            },
          },
        },
      });
      res.status(200).json(result);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        Message: "Eror !",
        info: error,
      });
    }
  } else {
    res.json({ msg: "Pilih Event Yang Tersedia!!" });
  }
};
export const deleteSeats = async (req, res) => {
  const seatID = req.body;
  try {
    const Remove = await prisma.seat.delete({
      where: seatID,
    });
    res.status(200).json({
      msg: `Berhasil Dihapus`,
      Info: Remove,
    });
  } catch (error) {
    res.status(400).json({
      msg: "Tidak ditemukan",
      Info: error.message,
    });
  }
};
export const findSeats = async (req, res) => {
  const { rowNum, seatNum } = req.body;
  try {
    let where = {};
    if (rowNum) where.rowNum = rowNum;
    if (seatNum) where.seatNum = seatNum;
    const find = await prisma.seat.findUnique({ where });
    if (find.lenght > 0) {
      return res.status(200).json(find);
    }
  } catch (error) {
    res.status(500).json({
      msg: "Eror !!",
      info: error.message,
    });
  }
};
