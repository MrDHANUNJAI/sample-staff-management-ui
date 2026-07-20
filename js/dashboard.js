const ctx = document.getElementById("attendanceChart");

new Chart(ctx, {

    type: "bar",

    data: {

        labels: [

            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat"

        ],

        datasets: [{

            label: "Attendance",

            data: [

                100,
                118,
                110,
                122,
                119,
                116

            ]

        }]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                labels: {

                    color: "white"

                }

            }

        },

        scales: {

            x: {

                ticks: {

                    color: "white"

                }

            },

            y: {

                ticks: {

                    color: "white"

                }

            }

        }

    }

});

document.getElementById("logout").onclick = () => {

    window.location.href = "index.html";

};