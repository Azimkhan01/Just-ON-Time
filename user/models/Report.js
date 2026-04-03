import mongoose from "mongoose";

const ReportSchema = new mongoose.Schema(
    {
        user: String,
        description: {
            type: String,
            required: true,
        },
        heading: String,
        aiDescription: String,

        questions: [
            {
                question: String,
            },
        ],

        answers: [
            {
                question: String,
                answer: String,
            },
        ],

        images: [
            {
                url: String,
                public_id: String,
            },
        ],

      
    },
    { timestamps: true }
);

// Prevent model overwrite error in Next.js
export default mongoose.models.Report ||
    mongoose.model("Report", ReportSchema);
