
const breedDescriptions: Record<string, string> = {
  affenpinscher:
    "A small, confident companion with a playful personality and a distinctive appearance.",

  beagle:
    "A cheerful little tracker who seems to notice every scent—and make every walk an adventure.",

  boxer:
    "Big-hearted and endlessly playful, a Boxer brings an enthusiastic bounce to everyday life.",

  bulldog:
    "A gentle and easygoing companion with a recognizable appearance.",

  chihuahua:
    "Tiny in size, but never in confidence. This pocket-sized companion stays close and stays watchful.",

  dachshund:
    "Small, spirited, and wonderfully low to the ground, with a nose for mischief and a loyal streak.",

  dalmatian:
    "A lively dog famous for its beautiful spotted coat.",

  doberman:
    "An intelligent and alert dog known for its loyalty.",

  husky:
    "An adventurous dog with a thick coat and striking appearance.",

  labrador:
    "Easygoing, social, and happiest nearby—whether that means a trail, a swim, or your favorite sofa.",

  poodle:
    "An intelligent and graceful dog with a distinctive curly coat.",

  pug:
    "A compact comedian with soft snores, a wrinkled smile, and an impressive talent for cuddling.",

  retriever:
    "Warm, willing, and usually ready to retrieve whatever is nearby—including your heart.",

  rottweiler:
    "A confident and loyal dog with a strong appearance.",

  shiba:
    "An independent and curious dog with a fox-like appearance.",

  shihtzu:
    "A sweet companion dog known for its long coat and friendly nature.",

  terrier:
    "A lively and curious group of dogs known for their energetic personalities."
};

export const getBreedDescription = (breed: string): string => {
  const normalized = breed.toLowerCase().replaceAll("-", " ").trim();

  const matchingBreed = Object.keys(breedDescriptions).find((key) =>
    normalized.includes(key)
  );

  return matchingBreed
    ? breedDescriptions[matchingBreed]
    : "Every breed has its own charm. Discover this dog's unique appearance and personality.";
};
