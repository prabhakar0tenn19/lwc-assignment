import { LightningElement } from 'lwc';

export default class Portfolio extends LightningElement {

    stats = [
        {
            label: 'CGPA',
            value: '8.81',
            note: 'Consistent academic performance'
        },
        {
            label: 'LeetCode',
            value: '400+',
            note: 'Strong problem-solving discipline'
        },
        {
            label: 'Overall Solved',
            value: '550+',
            note: 'DSA across core topics'
        },
        {
            label: 'Contest Rating',
            value: '1597',
            note: 'Competitive coding growth'
        }
    ];

    skills = [
        'Java',
        'Spring Boot',
        'REST APIs',
        'MongoDB',
        'SQL',
        'JWT Authentication',
        'GitHub',
        'Postman',
        'DSA',
        'DBMS',
        'OOPs'
    ];

    projects = [
        {
            title: 'Job Aggregator Platform',
            stack: 'Spring Boot, Jsoup, JWT, RBAC',
            highlights: [
                'Automated job data scraping pipeline',
                'Search and filter workflows for listings',
                'Secure authentication with role-based controls',
                'Clean REST API architecture for extensibility'
            ]
        },
        {
            title: 'Smart Stationery Store Management',
            stack: 'Spring Boot, MongoDB, Cloudinary, MapStruct',
            highlights: [
                'Inventory tracking with clear CRUD flows',
                'Cloudinary-based media management',
                'Soft-delete strategy for safer operations',
                'DTO-first design for robust API contracts'
            ]
        }
    ];

    contacts = [
        {
            label: 'Email',
            value: 'prabhakartenn@gmail.com',
            href: 'mailto:prabhakartenn@gmail.com'
        },
        {
            label: 'LinkedIn',
            value: 'linkedin.com/in/prabhakar-tenn-71a698288',
            href: 'https://linkedin.com/in/prabhakar-tenn-71a698288'
        },
        {
            label: 'GitHub',
            value: 'github.com/Prabhakar0tenn',
            href: 'https://github.com/Prabhakar0tenn'
        },
        {
            label: 'LeetCode',
            value: 'leetcode.com/u/spidyprabhakar',
            href: 'https://leetcode.com/u/spidyprabhakar'
        }
    ];
}