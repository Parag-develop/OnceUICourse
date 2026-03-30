"use client";

import {
    Text,
    Card,
    Column,
    Icon,
    Line,
    Media,
    Row,
    Grid,
    Badge,
    Avatar,
} from "@once-ui-system/core";

// Reusable Course Card Component
const CourseCard = ({
    instructor,
    instructorImage,
    title,
    description,
    imageSrc,
    likes,
    comments,
    level,
    duration
}: any) => {
    return (
        <Card radius="l-4" direction="column" border="neutral-alpha-medium" className="hover:shadow-lg transition-all hover:-translate-y-1">
            <Row fillWidth paddingX="20" paddingY="12" gap="8" vertical="center" horizontal="between">
                <Row gap="8" vertical="center">
                    <Avatar size="xs" src={instructorImage} />
                    <Text variant="label-default-s">{instructor}</Text>
                </Row>
                <Badge >{level}</Badge>
            </Row>
            <Media
                border="neutral-alpha-weak"
                sizes="400px"
                fillWidth
                aspectRatio="4 / 3"
                radius="l"
                alt={title}
                src={imageSrc}
            />
            <Column fillWidth paddingX="20" paddingY="24" gap="8">
                <Row horizontal="between" vertical="center">
                    <Text variant="body-default-xl">{title}</Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">{duration}</Text>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-s">
                    {description}
                </Text>
            </Column>
            <Line background="neutral-alpha-medium" />
            <Row
                paddingX="20" paddingY="12" gap="8" vertical="center"
                textVariant="label-default-s" onBackground="neutral-medium"
                horizontal="between"
            >
                <Row gap="8" vertical="center">
                    <Icon name="like" size="s" onBackground="neutral-strong" />
                    {likes}
                    <Icon name="chat" size="s" onBackground="neutral-strong" marginLeft="24" />
                    {comments}
                </Row>
                <Badge >Enroll Now</Badge>
            </Row>
        </Card>
    );
};

export default function Home() {
    // Hair Salon Courses Data
    const courses = [
        {
            instructor: "Emma Watson",
            instructorImage: "/images/avatar1.jpg",
            title: "Precision Cutting Mastery",
            description: "Master the art of precision cutting with advanced techniques for all hair types and textures.",
            imageSrc: "/images/cutting-course.jpg",
            likes: 128,
            comments: 23,
            level: "Advanced",
            duration: "8 weeks"
        },
        {
            instructor: "James Rodriguez",
            instructorImage: "/images/avatar2.jpg",
            title: "Color Theory & Application",
            description: "Learn professional coloring techniques from basics to advanced balayage and ombre.",
            imageSrc: "/images/color-course.jpg",
            likes: 156,
            comments: 31,
            level: "Intermediate",
            duration: "6 weeks"
        },
        {
            instructor: "Sophie Chen",
            instructorImage: "/images/avatar3.jpg",
            title: "Styling & Texture Specialist",
            description: "Perfect your styling skills with hands-on training in blowouts, updos, and texture techniques.",
            imageSrc: "/images/styling-course.jpg",
            likes: 94,
            comments: 17,
            level: "Beginner",
            duration: "4 weeks"
        },
        {
            instructor: "Marcus Webb",
            instructorImage: "/images/avatar4.jpg",
            title: "Men's Grooming Expert",
            description: "Specialize in men's haircuts, beard grooming, and modern barbering techniques.",
            imageSrc: "/images/mens-grooming.jpg",
            likes: 112,
            comments: 19,
            level: "Intermediate",
            duration: "5 weeks"
        },
        {
            instructor: "Isabella Rossi",
            instructorImage: "/images/avatar5.jpg",
            title: "Bridal & Event Styling",
            description: "Create stunning bridal looks and special occasion hairstyles that last all day.",
            imageSrc: "/images/bridal-course.jpg",
            likes: 203,
            comments: 42,
            level: "Advanced",
            duration: "6 weeks"
        },
        {
            instructor: "David Kim",
            instructorImage: "/images/avatar6.jpg",
            title: "Hair Extensions Pro",
            description: "Master various extension methods from tape-in to micro-link and fusion techniques.",
            imageSrc: "/images/extensions-course.jpg",
            likes: 87,
            comments: 14,
            level: "Advanced",
            duration: "4 weeks"
        },
        {
            instructor: "Nina Patel",
            instructorImage: "/images/avatar7.jpg",
            title: "Chemical Treatments Mastery",
            description: "Learn safe and effective perming, relaxing, and straightening techniques.",
            imageSrc: "/images/chemical-course.jpg",
            likes: 76,
            comments: 11,
            level: "Expert",
            duration: "7 weeks"
        },
        {
            instructor: "Carlos Mendez",
            instructorImage: "/images/avatar8.jpg",
            title: "Salon Business Management",
            description: "Essential skills for running a successful salon, from client relations to inventory.",
            imageSrc: "/images/business-course.jpg",
            likes: 145,
            comments: 28,
            level: "All Levels",
            duration: "8 weeks"
        }
    ];

    return (
        <div className="p-12 md:p-12 lg:p-24">
            {/* Header Section */}
            <Row marginBottom="32" vertical="center" horizontal="between">
                <Column gap="8">
                    <Text variant="heading-strong-xl">Courses</Text>
                    <Text variant="body-default-l" onBackground="neutral-weak">
                        Professional training for aspiring and experienced stylists
                    </Text>
                </Column>
                <Badge>
                    {courses.length} Courses Available
                </Badge>
            </Row>

            {/* Courses Grid */}
            <Grid
                columns={4}    // Desktop: 4 columns
                gap="24"       // Gap between cards
            >
                {courses.map((course, index) => (
                    <CourseCard key={index} {...course} />
                ))}
            </Grid>
        </div>
    );
}