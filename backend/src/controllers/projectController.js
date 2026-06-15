const Project = require("../models/Project");

const getProjects = async (
  req,
  res
) => {
  try {
    const projects =
      await Project.find().sort({
        createdAt: -1,
      });

    res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createProject = async (
  req,
  res
) => {
  try {
    const project =
      await Project.create(req.body);

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateProject = async (
  req,
  res
) => {
  try {
    const project =
      await Project.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const deleteProject = async (
  req,
  res
) => {
  try {
    await Project.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message:
        "Project Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};