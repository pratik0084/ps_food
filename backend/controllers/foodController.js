export const addFood = async (req, res) => {
  try {
    const { name, category, price } = req.body;

    const count = await foodModel.countDocuments({ category });
    const index = count + 1;

    const imageName = `${category}/${category}${index}.jpg.jpeg`;

    const newFood = new foodModel({
      name,
      category,
      price,
      image: imageName,
    });

    await newFood.save();

    res.json({ success: true });

  } catch (error) {
    console.log(error);
    res.json({ success: false });
  }
};