import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        type: {
            type: String,
            required: true,
            enum: ["Residential", "Commercial", "Apartment"],
        },

        price: {
            type: Number,
            required: true,
        },

        location: {
            type: String,
            required: true,
        },

        bedrooms: {
            type: Number,
            required: true,
        },

        bathrooms: {
            type: Number,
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

const Property = mongoose.model("Property", propertySchema);

export default Property;