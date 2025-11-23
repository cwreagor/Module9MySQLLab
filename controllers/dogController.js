let dogFavorites = [];

exports.getRandomDog = async (req, res) => {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching dog image" });
  }
};

exports.getDogByBreed = async (req, res) => {
  try {
    const { breed } = req.params;
    const response = await fetch(
      `https://dog.ceo/api/breed/${breed}/images/random`
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Could not find that breed" });
  }
};

exports.getMultipleDogs = async (req, res) => {
  try {
    const { count = 1 } = req.query;
    const response = await fetch(
      `https://dog.ceo/api/breeds/image/random/${count}`
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching multiple images" });
  }
};

exports.updateFavoriteDog = (req, res) => {
  const { id } = req.params;
  const { imageUrl } = req.body;

  if (!imageUrl) {
    return res.status(400).json({ message: "imageUrl is required" });
  }

  dogFavorites[id] = imageUrl;

  res.json({
    message: "Favorite dog updated",
    id,
    imageUrl
  });
};