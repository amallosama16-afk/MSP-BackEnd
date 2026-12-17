const User = require("../models/user.model");

exports.createUser = async (data) => {
  // TODO: Create a new user (do not return the password field)
  try {
    const user = await User.create({
      name: data.name,
      ...data
    });
    return user;
  } catch (err) {
    throw (err);
  }
};

exports.getAllUsers = async () => {
  // TODO: Return all users
  try {
    const user = await User.find();
    return user;
  } catch (err) {
    throw (err);
  }

};

exports.getUserById = async (id) => {
  // TODO: Return a single user by ID
  try {
    const user = await User.finById(id);
    return user;
  } catch (err) {
    throw (err);
  }
};

exports.updateUser = async (id, data) => {
  // TODO: Update a user by ID (return updated doc & run validators)
  try {
    const user = await User.findByIdAndUpdate(
      id, data, { new: true, runValidators: true }
    );
    return user;
  }
  catch (err) {
    throw (err);
  }
};

exports.deleteUser = async (id) => {
  // TODO: Delete a user by ID
  try {
    const user = await User.findByIdAndDelete(id);
    return user;
  } catch (err) {
    throw (err);
  }
};
