export const players = [
    {
        id: 1,
        name: "Virat Kohli",
        team: "India",
        role: "Batsman",
        style: "Aggressive",
        formats: {
            Test: { runs: 8848, avg: 49.15, sr: 55.56, matches: 113 },
            ODI: { runs: 13848, avg: 58.67, sr: 93.62, matches: 292 },
            T20: { runs: 4037, avg: 48.64, sr: 137.67, matches: 117 }
        },
        venueStats: {
            "eden-gardens": { runs: 1250, wickets: 0, matches: 15 },
            "lords": { runs: 680, wickets: 0, matches: 8 },
            "mcg": { runs: 940, wickets: 0, matches: 10 },
            "narendra-modi": { runs: 850, wickets: 0, matches: 12 },
            "the-wanders": { runs: 420, wickets: 0, matches: 5 }
        },
        environmentalPerformance: {
            pitch: { Pace: 4500, Spin: 6200, Balanced: 3148 },
            weather: { Sunny: 7200, Overcast: 4500, Rainy: 2148 },
            conditions: { HighWind: 3200, Dew: 5400, Regular: 5248 }
        },
        recentScores: [82, 45, 117, 12, 56],
        imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&h=400&fit=crop"
    },
    {
        id: 2,
        name: "Babar Azam",
        team: "Pakistan",
        role: "Batsman",
        style: "Technical",
        formats: {
            Test: { runs: 3898, avg: 45.85, sr: 54.32, matches: 52 },
            ODI: { runs: 5729, avg: 56.72, sr: 88.75, matches: 117 },
            T20: { runs: 3749, avg: 41.20, sr: 129.12, matches: 109 }
        },
        venueStats: {
            "eden-gardens": { runs: 450, wickets: 0, matches: 5 },
            "lords": { runs: 320, wickets: 0, matches: 4 },
            "mcg": { runs: 580, wickets: 0, matches: 6 },
            "narendra-modi": { runs: 210, wickets: 0, matches: 3 },
            "the-wanders": { runs: 390, wickets: 0, matches: 4 }
        },
        environmentalPerformance: {
            pitch: { Pace: 2800, Spin: 5400, Balanced: 1377 },
            weather: { Sunny: 6500, Overcast: 3200, Rainy: 3677 },
            conditions: { HighWind: 2100, Dew: 6200, Regular: 5077 }
        },
        recentScores: [66, 74, 10, 51, 101],
        imageUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&h=400&fit=crop"
    },
    {
        id: 3,
        name: "Jasprit Bumrah",
        team: "India",
        role: "Bowler",
        style: "Express Pace",
        formats: {
            Test: { wickets: 159, avg: 20.69, econ: 2.74, matches: 36 },
            ODI: { wickets: 149, avg: 23.55, econ: 4.59, matches: 89 },
            T20: { wickets: 89, avg: 17.74, econ: 6.27, matches: 70 }
        },
        venueStats: {
            "eden-gardens": { runs: 45, wickets: 32, matches: 12 },
            "lords": { runs: 12, wickets: 18, matches: 6 },
            "mcg": { runs: 28, wickets: 25, matches: 8 },
            "narendra-modi": { runs: 35, wickets: 42, matches: 10 },
            "the-wanders": { runs: 10, wickets: 20, matches: 4 }
        },
        environmentalPerformance: {
            pitch: { Pace: 180, Spin: 45, Balanced: 172 }, // Wickets
            weather: { Sunny: 120, Overcast: 210, Rainy: 67 },
            conditions: { HighWind: 145, Dew: 85, Regular: 167 }
        },
        recentWickets: [2, 4, 1, 3, 0],
        imageUrl: "https://images.unsplash.com/photo-1512719994953-eabf50895df7?w=400&h=400&fit=crop"
    },
    {
        id: 4,
        name: "Steve Smith",
        team: "Australia",
        role: "Batsman",
        style: "Unorthodox",
        formats: {
            Test: { runs: 9685, avg: 56.97, sr: 53.40, matches: 109 },
            ODI: { runs: 5356, avg: 43.54, sr: 87.41, matches: 155 },
            T20: { runs: 1094, avg: 24.86, sr: 125.17, matches: 67 }
        },
        venueStats: {
            "eden-gardens": { runs: 310, wickets: 0, matches: 5 },
            "lords": { runs: 850, wickets: 0, matches: 8 },
            "mcg": { runs: 1420, wickets: 0, matches: 15 },
            "narendra-modi": { runs: 120, wickets: 0, matches: 2 },
            "the-wanders": { runs: 450, wickets: 0, matches: 5 }
        },
        environmentalPerformance: {
            pitch: { Pace: 7200, Spin: 5400, Balanced: 3535 },
            weather: { Sunny: 8500, Overcast: 4200, Rainy: 3435 },
            conditions: { HighWind: 2800, Dew: 4100, Regular: 9235 }
        },
        recentScores: [12, 91, 34, 110, 5],
        imageUrl: "https://images.unsplash.com/photo-1508341591423-4347099e1f19?w=400&h=400&fit=crop"
    },
    {
        id: 5,
        name: "Rashid Khan",
        team: "Afghanistan",
        role: "Bowler",
        style: "Leg-Spin",
        formats: {
            Test: { wickets: 34, avg: 22.35, econ: 2.97, matches: 5 },
            ODI: { wickets: 183, avg: 18.52, econ: 4.24, matches: 103 },
            T20: { wickets: 138, avg: 14.80, econ: 6.07, matches: 82 }
        },
        venueStats: {
            "eden-gardens": { runs: 120, wickets: 56, matches: 20 },
            "lords": { runs: 45, wickets: 12, matches: 5 },
            "mcg": { runs: 67, wickets: 24, matches: 8 },
            "narendra-modi": { runs: 88, wickets: 65, matches: 15 },
            "the-wanders": { runs: 34, wickets: 18, matches: 6 }
        },
        environmentalPerformance: {
            pitch: { Pace: 45, Spin: 260, Balanced: 50 },
            weather: { Sunny: 180, Overcast: 120, Rainy: 55 },
            conditions: { HighWind: 95, Dew: 80, Regular: 180 }
        },
        recentWickets: [3, 2, 1, 5, 2],
        imageUrl: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=400&h=400&fit=crop"
    },
    {
        id: 6,
        name: "Rohit Sharma",
        team: "India",
        role: "Batsman",
        style: "Explosive",
        formats: {
            Test: { runs: 4137, avg: 45.46, sr: 56.23, matches: 59 },
            ODI: { runs: 10709, avg: 49.12, sr: 91.97, matches: 262 },
            T20: { runs: 3974, avg: 31.79, sr: 139.97, matches: 151 }
        },
        venueStats: {
            "eden-gardens": { runs: 1540, wickets: 0, matches: 25 },
            "lords": { runs: 420, wickets: 0, matches: 6 },
            "mcg": { runs: 680, wickets: 0, matches: 9 },
            "narendra-modi": { runs: 920, wickets: 0, matches: 14 },
            "the-wanders": { runs: 310, wickets: 0, matches: 5 }
        },
        environmentalPerformance: {
            pitch: { Pace: 5200, Spin: 8400, Balanced: 5220 },
            weather: { Sunny: 9500, Overcast: 6200, Rainy: 3120 },
            conditions: { HighWind: 4100, Dew: 7200, Regular: 7520 }
        },
        recentScores: [131, 46, 0, 81, 13],
        imageUrl: "https://images.unsplash.com/photo-1493106819501-66d381c466f1?w=400&h=400&fit=crop"
    }
];

export const stadiums = [
    {
        id: "eden-gardens",
        name: "Eden Gardens",
        location: "Kolkata, India",
        stats: {
            avgFirstInnings: 295,
            highestScore: 404,
            totalMatches: 35,
            pitchType: "Spin Friendly"
        }
    },
    {
        id: "lords",
        name: "Lord's",
        location: "London, UK",
        stats: {
            avgFirstInnings: 260,
            highestScore: 334,
            totalMatches: 82,
            pitchType: "Balanced / Pace"
        }
    },
    {
        id: "mcg",
        name: "Melbourne Cricket Ground",
        location: "Melbourne, Australia",
        stats: {
            avgFirstInnings: 220,
            highestScore: 344,
            totalMatches: 150,
            pitchType: "Large Outfield / Pace"
        }
    },
    {
        id: "narendra-modi",
        name: "Narendra Modi Stadium",
        location: "Ahmedabad, India",
        stats: {
            avgFirstInnings: 243,
            highestScore: 365,
            totalMatches: 30,
            pitchType: "Varied / Spin"
        }
    },
    {
        id: "the-wanders",
        name: "The Wanderers",
        location: "Johannesburg, SA",
        stats: {
            avgFirstInnings: 235,
            highestScore: 438,
            totalMatches: 52,
            pitchType: "Fast & Bouncy"
        }
    }
];
