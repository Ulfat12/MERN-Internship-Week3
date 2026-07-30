const express = require("express");

const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Task Management APIs
 */

// CREATE TASK
router.post("/", auth, async (req, res) => {

    try {

        const task = await Task.create({

            ...req.body,

            userId: req.user.id

        });

        res.status(201).json({

            message: "Task Created Successfully",

            task

        });

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

});

// GET TASKS (Search + Filter + Sort)
router.get("/", auth, async (req, res) => {

    try{

        const {

            status,

            priority,

            search,

            sort

        } = req.query;

        const query = {

            userId:req.user.id

        };

        if(status){

            query.status=status;

        }

        if(priority){

            query.priority=priority;

        }

        if(search){

            query.title={

                $regex:search,

                $options:"i"

            };

        }

        let tasks = Task.find(query);

        if(sort==="old"){

            tasks=tasks.sort({

                createdAt:1

            });

        }

        else{

            tasks=tasks.sort({

                createdAt:-1

            });

        }

        res.json(

            await tasks

        );

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

});

// UPDATE TASK
router.put("/:id", auth, async (req, res) => {

    try{

        const task = await Task.findOneAndUpdate(

            {

                _id:req.params.id,

                userId:req.user.id

            },

            req.body,

            {

                new:true

            }

        );

        if(!task){

            return res.status(404).json({

                message:"Task Not Found"

            });

        }

        res.json({

            message:"Task Updated Successfully",

            task

        });

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

});

// DELETE TASK
router.delete("/:id", auth, async (req, res) => {

    try{

        const task = await Task.findOneAndDelete({

            _id:req.params.id,

            userId:req.user.id

        });

        if(!task){

            return res.status(404).json({

                message:"Task Not Found"

            });

        }

        res.json({

            message:"Task Deleted Successfully"

        });

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

});

module.exports=router;