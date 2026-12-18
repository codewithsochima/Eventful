import mongoose, { Document, Schema } from "mongoose"
import bcrypt from "bcryptjs"

export type UserRole = "creator" | "eventee"

export interface IUser extends Document {
  fullName: string
  email: string
  password: string
  role: UserRole
  comparePassword(candidatePassword: string): Promise<boolean>
}

const userSchema = new Schema<IUser>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    },
    role: {
      type: String,
      enum: ["creator", "eventee"],
      required: true
    }
  },
  {
    timestamps: true
  }
)

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return

  this.password = await bcrypt.hash(this.password, 12)
})

userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password)
}

const User = mongoose.model<IUser>("User", userSchema)

export default User
