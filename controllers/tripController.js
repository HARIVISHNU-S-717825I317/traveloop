const prisma = require("../prismaClient");

exports.createTrip = async (req, res) => {
  try {
    const { title, description, startDate, endDate, budget, userId } = req.body;

    const trip = await prisma.trip.create({
      data: {
        title,
        description,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        budget,
        userId,
      },
    });

    res.status(201).json({
      message: "Trip created successfully",
      trip,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

exports.getTrips = async (req, res) => {
  try {
    const trips = await prisma.trip.findMany();

    res.json(trips);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};
