import mongoose from "mongoose";

const agentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
        },

        phone: {
            type: String,
            required: true,
        },

        image: {
            type: String,
        },

        description: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const Agent = mongoose.model("Agent", agentSchema);

export default Agent;