exports.fileFilter = (req, file, cb) => {
const isValidFile = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
].includes(file.mimetype);
cb(null,isValidFile)
};

