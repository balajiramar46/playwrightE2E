export interface SyntheticTestData {

    positive: any[];

    negative: any[];

    boundary: any[];

    sqlInjection: string[];

    xss: string[];

}

export function generateSyntheticData() : SyntheticTestData {

    return {

        positive: [

            {
                username: "Admin",
                password: "admin123"
            },

            {
                firstName: "John",
                lastName: "David",
                email: "john@test.com",
                phone: "9876543210"
            }

        ],

        negative: [

            {
                username: "",
                password: ""
            },

            {
                username: "invalid_user",
                password: "wrong_password"
            }

        ],

        boundary: [

            {
                username: "A"
            },

            {
                username: "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
            }

        ],

        sqlInjection: [

            "' OR '1'='1",

            "'; DROP TABLE USERS;--",

            "' UNION SELECT * FROM USERS --"

        ],

        xss: [

            "<script>alert('XSS')</script>",

            "<img src=x onerror=alert(1)>",

            "<svg/onload=alert(1)>"

        ]

    };

}