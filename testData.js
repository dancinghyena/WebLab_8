const mongoose = require('mongoose');
const Course = require('./models/courseSchema');

require('dotenv').config();

// MongoDB Connection URI (set DATABASE_URL in .env)
const MONGODB_URI = process.env.DATABASE_URL;

if (!MONGODB_URI) {
    console.error('✗ Missing DATABASE_URL. Create a .env file (see .env.example).');
    process.exit(1);
}

const CATEGORIES = [
    'Web Development',
    'Design',
    'Marketing',
    'Data Science',
    'Mobile Development',
    'Other'
];

const SEED_COUNT = Number.parseInt(process.env.SEED_COUNT ?? '750', 10);
const SHOULD_CLEAR = (process.env.SEED_CLEAR ?? 'true').toLowerCase() !== 'false';

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
    return arr[randInt(0, arr.length - 1)];
}

function randPrice() {
    const whole = randInt(19, 199);
    const cents = pick([0, 49, 99]);
    return Number(`${whole}.${String(cents).padStart(2, '0')}`);
}

function randDateWithinDays(daysBack = 730) {
    const now = Date.now();
    const past = now - randInt(0, daysBack) * 24 * 60 * 60 * 1000;
    return new Date(past);
}

function makeInstructorName() {
    const first = [
        'Ava', 'Noah', 'Liam', 'Mia', 'Sophia', 'Ethan', 'Olivia', 'Lucas', 'Emma', 'Amir',
        'Sara', 'Nora', 'Yara', 'Omar', 'Zain', 'Layla', 'Daniel', 'Chloe', 'Hana', 'Leo'
    ];
    const last = [
        'Smith', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Martinez', 'Garcia', 'Anderson',
        'Thomas', 'Taylor', 'Moore', 'Jackson', 'White', 'Harris', 'Clark', 'Lewis', 'Young'
    ];
    return `${pick(first)} ${pick(last)}`;
}

function makeTitle(category) {
    const level = pick(['Beginner', 'Intermediate', 'Advanced', 'Complete', 'Practical', 'Hands-On']);
    const yearTag = pick(['2024', '2025', '2026']);

    switch (category) {
        case 'Web Development': {
            const topic = pick(['Node.js', 'Express', 'REST APIs', 'React', 'Next.js', 'TypeScript', 'MongoDB', 'Full-Stack']);
            const focus = pick(['from Scratch', 'in Practice', 'Bootcamp', 'Masterclass', 'Crash Course', 'Project-Based']);
            return `${level} ${topic} ${focus} (${yearTag})`;
        }
        case 'Design': {
            const topic = pick(['UI/UX', 'Figma', 'Design Systems', 'Typography', 'Color Theory', 'Product Design', 'Wireframing']);
            const focus = pick(['Masterclass', 'Workshop', 'Bootcamp', 'Essentials', 'in Practice']);
            return `${level} ${topic} ${focus} (${yearTag})`;
        }
        case 'Marketing': {
            const topic = pick(['SEO', 'Content Marketing', 'Email Marketing', 'Social Media', 'Google Ads', 'Brand Strategy', 'Analytics']);
            const focus = pick(['Playbook', 'Essentials', 'Blueprint', 'Crash Course', 'Strategy Lab']);
            return `${level} ${topic} ${focus} (${yearTag})`;
        }
        case 'Data Science': {
            const topic = pick(['Python', 'Pandas', 'Machine Learning', 'Data Visualization', 'Statistics', 'SQL', 'Deep Learning']);
            const focus = pick(['Bootcamp', 'Masterclass', 'for Real Projects', 'from Zero to Hero', 'in Practice']);
            return `${level} ${topic} ${focus} (${yearTag})`;
        }
        case 'Mobile Development': {
            const topic = pick(['React Native', 'Flutter', 'iOS', 'Android', 'Mobile UI', 'App Architecture']);
            const focus = pick(['Bootcamp', 'Masterclass', 'Project-Based', 'Essentials', 'in Practice']);
            return `${level} ${topic} ${focus} (${yearTag})`;
        }
        default: {
            const topic = pick(['Career Skills', 'Productivity', 'Communication', 'Leadership', 'Freelancing', 'AI Tools']);
            const focus = pick(['Essentials', 'Toolkit', 'Playbook', 'Workshop', 'Masterclass']);
            return `${level} ${topic} ${focus} (${yearTag})`;
        }
    }
}

function makeDescription(category) {
    const outcomes = {
        'Web Development': [
            'Build RESTful APIs with proper validation and error handling',
            'Design clean route structure and scalable project layout',
            'Work with MongoDB data modeling and common query patterns'
        ],
        'Design': [
            'Create polished UI in Figma with reusable components',
            'Apply UX principles to improve usability and clarity',
            'Build a consistent design system for real products'
        ],
        'Marketing': [
            'Plan campaigns and measure results with clear KPIs',
            'Improve search visibility with practical SEO steps',
            'Write and optimize ads, emails, and landing pages'
        ],
        'Data Science': [
            'Analyze datasets using practical Python workflows',
            'Build predictive models and evaluate performance',
            'Communicate insights with effective visualizations'
        ],
        'Mobile Development': [
            'Build cross-platform apps and ship production features',
            'Design smooth navigation and state management',
            'Integrate APIs and handle offline/async flows'
        ],
        'Other': [
            'Develop practical skills you can use immediately',
            'Follow a project-based path with clear milestones',
            'Apply frameworks and templates to real scenarios'
        ]
    };

    const base = pick(outcomes[category] ?? outcomes.Other);
    const extra = pick([
        'Includes hands-on exercises and mini-projects.',
        'Includes quizzes and practical checkpoints.',
        'Includes real-world examples and best practices.',
        'Includes downloadable resources and templates.'
    ]);

    return `${base}. ${extra}`;
}

function generateCourses(count) {
    const courses = [];
    for (let i = 0; i < count; i++) {
        const category = pick(CATEGORIES);
        courses.push({
            title: makeTitle(category),
            description: makeDescription(category),
            instructorName: makeInstructorName(),
            price: randPrice(),
            category,
            enrolledStudents: randInt(0, 20000),
            createdAt: randDateWithinDays(900)
        });
    }
    return courses;
}

// Function to seed the database
async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(MONGODB_URI);
        console.log('✓ Connected to MongoDB');

        if (!Number.isFinite(SEED_COUNT) || SEED_COUNT <= 0) {
            throw new Error('Invalid SEED_COUNT. Set SEED_COUNT to a positive integer (e.g., 750).');
        }

        if (SHOULD_CLEAR) {
            // Clear existing courses
            await Course.deleteMany({});
            console.log('✓ Cleared existing courses');
        } else {
            console.log('ℹ SEED_CLEAR=false, keeping existing courses');
        }

        const courses = generateCourses(SEED_COUNT);

        // Insert generated courses
        const insertedCourses = await Course.insertMany(courses, { ordered: false });
        console.log(`✓ Successfully inserted ${insertedCourses.length} course(s)\n`);

        // Display a small sample
        console.log('Sample Courses Added (first 10):');
        console.log('='.repeat(80));
        insertedCourses.slice(0, 10).forEach((course, index) => {
            console.log(`\n${index + 1}. ${course.title}`);
            console.log(`   ID: ${course._id}`);
            console.log(`   Instructor: ${course.instructorName}`);
            console.log(`   Price: $${course.price}`);
            console.log(`   Category: ${course.category}`);
            console.log(`   Enrolled Students: ${course.enrolledStudents}`);
        });

        console.log('\n' + '='.repeat(80));
        console.log('\n✓ Database seeding completed successfully!');
        console.log(`\nSeed config: SEED_COUNT=${SEED_COUNT}, SEED_CLEAR=${SHOULD_CLEAR}`);
        console.log('\nYou can now start your server with: npm start');
        console.log('Or use: node app.js');

    } catch (error) {
        console.error('✗ Error seeding database:', error.message);
    } finally {
        // Close the connection
        await mongoose.connection.close();
        console.log('\n✓ MongoDB connection closed');
    }
}

// Run the seed function
seedDatabase();
