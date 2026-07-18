const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const toPositiveInt = (value, fallback) => {
    const parsed = Number.parseInt(value, 10);
    return Number.isNaN(parsed) || parsed <= 0 ? fallback : parsed;
};

const hasId = (idArray, targetId) =>
    idArray.some((id) => String(id) === String(targetId));

const removeId = (idArray, targetId) =>
    idArray.filter((id) => String(id) !== String(targetId));

// Register
exports.register = async (req, res) => {
    try {

        const {
            name,
            email,
            password,
            phone,
            age,
            gender,
            location
        } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            phone,
            age,
            gender,
            location
        });

        await user.save();

        res.status(201).json({
            message: "Registration Successful"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

// Login
exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid Email"
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            "secretkey",
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login Successful",
            token,
            user
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

// Get All Users (Only Opposite Gender)
exports.getUsers = async (req, res) => {
    try {
        // Get current logged-in user
        const currentUser = await User.findById(req.user.id).select("gender");

        if (!currentUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        let oppositeGender;

        if (currentUser.gender?.toLowerCase() === "male") {
            oppositeGender = "Female";
        } else if (currentUser.gender?.toLowerCase() === "female") {
            oppositeGender = "Male";
        } else {
            // If gender is not Male/Female, return all except current user
            const users = await User.find({
                _id: { $ne: currentUser._id }
            }).select("-password");

            return res.json(users);
        }

        const users = await User.find({
            _id: { $ne: currentUser._id }, // Exclude logged-in user
            gender: { $regex: `^${oppositeGender}$`, $options: "i" }
        }).select("-password");

        res.json(users);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Get User By ID
exports.getUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id).select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        res.json(user);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Update User
exports.updateUser = async (req, res) => {

    try {

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        ).select("-password");

        res.json({
            message: "Profile Updated",
            user
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Delete User
exports.deleteUser = async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "User Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Like User
exports.likeUser = async (req, res) => {

    try {

        const userId = req.user?.id || req.body.userId;
        const { likedUserId } = req.body;

        if (!userId || !likedUserId) {
            return res.status(400).json({
                message: "userId and likedUserId are required"
            });
        }

        if (String(userId) === String(likedUserId)) {
            return res.status(400).json({
                message: "You cannot like yourself"
            });
        }

        const user = await User.findById(userId);
        const likedUser = await User.findById(likedUserId);

        if (!user || !likedUser) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        if (!hasId(user.likes, likedUserId)) {

            user.likes.push(likedUserId);

            await user.save();

        }

        if (hasId(likedUser.likes, userId)) {

            if (!hasId(user.matches, likedUserId))
                user.matches.push(likedUserId);

            if (!hasId(likedUser.matches, userId))
                likedUser.matches.push(userId);

            await user.save();
            await likedUser.save();

            return res.json({
                message: "It's a Match!",
                isMatch: true,
                matchedUserId: likedUserId
            });

        }

        res.json({
            message: "User Liked",
            isMatch: false
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get Matches
exports.getMatches = async (req, res) => {

    try {

        const targetUserId = req.params.id || req.user?.id;
        const user = await User.findById(targetUserId)
            .populate("matches", "-password");

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.json(user.matches);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get Current User Matches
exports.getMyMatches = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .populate("matches", "-password");

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.json(user.matches);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Update Profile
exports.updateProfile = async (req, res) => {

    try {

        const user = await User.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true
            }

        ).select("-password");

        res.json({

            message: "Profile Updated",

            user

        });

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

// Search Users
// Search Users
exports.searchUsers = async (req, res) => {
    try {
        const {
            q,
            location,
            gender,
            minAge,
            maxAge,
            interests,
            includeMeta,
            page = "1",
            limit = "20"
        } = req.query;

        const currentUser = await User.findById(req.user.id)
            .select("gender likes matches");

        if (!currentUser) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        const query = {};

        // Exclude current logged-in user
        query._id = { $ne: currentUser._id };

        // Hide liked & matched users only when NOT searching
        if (!q) {
            query._id = {
                $nin: [
                    currentUser._id,
                    ...currentUser.likes,
                    ...currentUser.matches
                ]
            };
        }

        // Default: show opposite gender
        if (!gender) {
            if (currentUser.gender?.toLowerCase() === "male") {
                query.gender = { $regex: "^female$", $options: "i" };
            } else if (currentUser.gender?.toLowerCase() === "female") {
                query.gender = { $regex: "^male$", $options: "i" };
            }
        }

        // Gender filter (overrides default)
        if (gender) {
            query.gender = {
                $regex: `^${gender}$`,
                $options: "i"
            };
        }

        // Search by keyword
        if (q) {
            query.$or = [
                { name: { $regex: q, $options: "i" } },
                { bio: { $regex: q, $options: "i" } },
                { location: { $regex: q, $options: "i" } }
            ];
        }

        // Location filter
        if (location) {
            query.location = {
                $regex: location,
                $options: "i"
            };
        }

        // Age filter
        if (minAge || maxAge) {
            query.age = {};

            if (minAge) {
                query.age.$gte = Number(minAge);
            }

            if (maxAge) {
                query.age.$lte = Number(maxAge);
            }
        }

        // Interests filter
        if (interests) {
            const interestsArray = String(interests)
                .split(",")
                .map(item => item.trim())
                .filter(Boolean);

            if (interestsArray.length > 0) {
                query.interests = {
                    $in: interestsArray
                };
            }
        }

        const pageNumber = toPositiveInt(page, 1);
        const perPage = Math.min(toPositiveInt(limit, 20), 50);
        const skip = (pageNumber - 1) * perPage;

        const [users, total] = await Promise.all([
            User.find(query)
                .select("-password")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(perPage),

            User.countDocuments(query)
        ]);

        const pagination = {
            page: pageNumber,
            limit: perPage,
            total,
            totalPages: Math.ceil(total / perPage)
        };

        if (
            String(includeMeta) === "true" ||
            String(includeMeta) === "1"
        ) {
            return res.json({
                users,
                pagination
            });
        }

        return res.json(users);

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: err.message
        });
    }
};

// Match Suggestions
exports.getMatchSuggestions = async (req, res) => {

    try {

        const limit = Math.min(toPositiveInt(req.query.limit, 20), 50);

        const currentUser = await User.findById(req.user.id)
            .select("name age gender location interests likes matches");

        if (!currentUser) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        const excludedIds = [
            currentUser._id,
            ...currentUser.likes,
            ...currentUser.matches
        ];

        const candidates = await User.find({
            _id: { $nin: excludedIds }
        }).select("-password");

        const currentInterests = new Set(currentUser.interests || []);

        const suggestions = candidates
            .map((candidate) => {
                let score = 0;

                if (currentUser.location && candidate.location &&
                    currentUser.location.toLowerCase() === candidate.location.toLowerCase()) {
                    score += 3;
                }

                if (typeof currentUser.age === "number" && typeof candidate.age === "number") {
                    const ageDiff = Math.abs(currentUser.age - candidate.age);
                    if (ageDiff <= 3) score += 2;
                    else if (ageDiff <= 6) score += 1;
                }

                const sharedInterests = (candidate.interests || []).filter((interest) =>
                    currentInterests.has(interest)
                );

                score += sharedInterests.length;

                return {
                    user: candidate,
                    score,
                    sharedInterests
                };
            })
            .sort((a, b) => b.score - a.score)
            .slice(0, limit);

        res.json({
            suggestions,
            count: suggestions.length
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Unlike User
exports.unlikeUser = async (req, res) => {

    try {

        const userId = req.user?.id;
        const { likedUserId } = req.params;

        if (!userId || !likedUserId) {
            return res.status(400).json({
                message: "likedUserId is required"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        user.likes = removeId(user.likes, likedUserId);
        await user.save();

        res.json({
            message: "Like Removed"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Unmatch User
exports.unmatchUser = async (req, res) => {

    try {

        const userId = req.user?.id;
        const { matchedUserId } = req.params;

        if (!userId || !matchedUserId) {
            return res.status(400).json({
                message: "matchedUserId is required"
            });
        }

        const [user, matchedUser] = await Promise.all([
            User.findById(userId),
            User.findById(matchedUserId)
        ]);

        if (!user || !matchedUser) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        user.matches = removeId(user.matches, matchedUserId);
        matchedUser.matches = removeId(matchedUser.matches, userId);

        await Promise.all([user.save(), matchedUser.save()]);

        res.json({
            message: "Unmatched Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get Received Likes (users who liked current user)
exports.getReceivedLikes = async (req, res) => {

    try {

        const currentUser = await User.findById(req.user.id)
            .select("matches");

        if (!currentUser) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        const receivedLikes = await User.find({
            likes: currentUser._id,
            _id: { $nin: [currentUser._id, ...currentUser.matches] }
        }).select("-password");

        res.json(receivedLikes);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get Sent Likes
exports.getSentLikes = async (req, res) => {

    try {

        const currentUser = await User.findById(req.user.id)
            .populate("likes", "-password")
            .select("likes");

        if (!currentUser) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.json(currentUser.likes);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Match Status With Another User
exports.getMatchStatus = async (req, res) => {

    try {

        const currentUserId = req.user?.id;
        const { otherUserId } = req.params;

        if (!currentUserId || !otherUserId) {
            return res.status(400).json({
                message: "otherUserId is required"
            });
        }

        const [currentUser, otherUser] = await Promise.all([
            User.findById(currentUserId).select("likes matches"),
            User.findById(otherUserId).select("likes matches")
        ]);

        if (!currentUser || !otherUser) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        const iLiked = hasId(currentUser.likes, otherUserId);
        const likedMe = hasId(otherUser.likes, currentUserId);
        const isMatch = hasId(currentUser.matches, otherUserId) ||
            (iLiked && likedMe);

        res.json({
            isMatch,
            iLiked,
            likedMe
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Match Dashboard (single request payload for frontend)
exports.getMatchDashboard = async (req, res) => {

    try {

        const currentUser = await User.findById(req.user.id)
            .populate("matches", "-password")
            .populate("likes", "-password")
            .select("matches likes");

        if (!currentUser) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        const receivedLikes = await User.find({
            likes: currentUser._id,
            _id: { $nin: [currentUser._id, ...currentUser.matches] }
        }).select("-password");

        res.json({
            matches: currentUser.matches,
            receivedLikes,
            sentLikes: currentUser.likes,
            counts: {
                matches: currentUser.matches.length,
                receivedLikes: receivedLikes.length,
                sentLikes: currentUser.likes.length
            }
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};