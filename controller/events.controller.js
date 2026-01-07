import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const addEvent = async (req, res) => {
  try {
    const { eventName, eventDate, venue, price } = req.body;
    const createEvent = await prisma.events.create({
      data: {
        eventName: eventName,
        eventDate: new Date(eventDate),
        venue: venue,
        price: parseInt(price),
        image: req.file.filename,
      },
    });
    res.status(200).json(createEvent);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const eventID = req.body;
    const Remove = await prisma.events.delete({
      where: eventID,
    });
    if (!Remove) {
      return res
        .status(200)
        .json(`Event dengan ${eventID.eventID} tidak tersedia`);
    }
    return res.status(200).json({
      message: "Events Berhasil Dihapus",
      Event: Remove,
    });
  } catch (error) {
    res.status(400).json({
      Information: `Event dengan ${eventID.eventID} tidak tersedia`,
      msg: error.message,
    });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const { eventName, eventDate, venue, price } = req.body;
    const update = await prisma.events.update({
      where: {
        eventID: parseInt(req.params.eventID),
      },
      data: {
        eventName: eventName,
        eventDate: new Date(eventDate),
        venue: venue,
        price: parseInt(price),
        ...(req.file && { image: req.file.filename }),
      },
    });
    res.status(200).json({
      Information: `Event berhasil di update`,
      Data: update,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      Information: "Event Not Found",
      msg: error.message,
    });
  }
};

export const findEvent = async (req, res) => {
  const { eventName, venue } = req.query;
  try {
    let where = {};
    if (eventName) where.eventName = eventName;
    if (venue) where.venue = venue;
    const find = await prisma.events.findMany({ where });
    if (find.length > 0) {
      console.log(typeof eventDate);
      return res.status(200).json(find);
    }
    return res.status(404).json({
      message: "Event tidak ditemukan",
      Info: find,
    });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
