

module.exports = (err, req, next) =>{
    console.log(err.stack);
    res.status(500).json({ message: "Server Error" });
};