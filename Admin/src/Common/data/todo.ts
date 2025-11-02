import avatar1 from "assets/images/users/avatar-1.jpg";
import avatar2 from "assets/images/users/avatar-2.jpg";
import avatar3 from "assets/images/users/avatar-3.jpg";
import avatar4 from "assets/images/users/avatar-3.jpg";
import avatar5 from "assets/images/users/avatar-5.jpg";
import avatar6 from "assets/images/users/avatar-6.jpg";
import avatar7 from "assets/images/users/avatar-7.jpg";
import avatar8 from "assets/images/users/avatar-8.jpg";
import avatar9 from "assets/images/users/avatar-9.jpg";
import avatar10 from "assets/images/users/avatar-10.jpg";

const todoList = [{
    id: '1',
    checkedElem: false,
    todo: 'Added Email Templates',
    assignedto: [{
        name: "Curtis Saenz",
        avatar: { src: avatar1 },
    }, {
        name: "John Robles",
        avatar: { src: avatar3 },
    }
    ],
    dueDate: '03 Apr, 2022',
    status: 'Inprogress',
    priority: "High"
}, {
    id: '2',
    checkedElem: false,
    todo: 'Additional Mailbox',
    assignedto: [{
        name: "Virgie Price",
        avatar: { src: avatar5 },
    }, {
        name: "Diego Norris",
        avatar: { src: avatar9 },
    }, {
        name: "Anthony Mills",
        avatar: { src: avatar10 },
    }
    ],
    dueDate: '02 Apr, 2022',
    status: 'Pending',
    priority: "Medium"
}, {
    id: '3',
    checkedElem: true,
    todo: 'Make a creating an account profile',
    assignedto: [{
        name: "Virgie Price",
        avatar: { src: avatar5 },
    }, {
        name: "Marian Angel",
        avatar: { src: avatar6 },
    }, {
        name: "Johnnie Walton",
        avatar: { src: avatar7 },
    }, {
        name: "Donna Weston",
        avatar: { src: avatar8 },
    }
    ],
    dueDate: '02 May, 2022',
    status: 'Completed',
    priority: "Low"
}, {
    id: '4',
    checkedElem: true,
    todo: 'Added new tabs styles',
    assignedto: [{
        name: "James Forbes",
        avatar: { src: avatar2 },
    }
    ],
    dueDate: '01 May, 2022',
    status: 'New',
    priority: "Low"
}, {
    id: '5',
    checkedElem: false,
    todo: 'Added bdge new style - gradient',
    assignedto: [{
        name: "John Robles",
        avatar: { src: avatar3 },
    }, {
        name: "Anthony Mills",
        avatar: { src: avatar10 },
    }, {
        name: "Diego Norris",
        avatar: { src: avatar9 },
    }
    ],
    dueDate: '01 May, 2022',
    status: 'Inprogress',
    priority: "Medium"
}, {
    id: '6',
    checkedElem: false,
    todo: 'Added Back to Top button',
    assignedto: [{
        name: "Marian Angel",
        avatar: { src: avatar6 },
    }, {
        name: "Johnnie Walton",
        avatar: { src: avatar7 },
    }
    ],
    dueDate: '30 Apr, 2022',
    status: 'Inprogress',
    priority: "High"
}, {
    id: '7',
    checkedElem: true,
    todo: 'Added File Manager Apps',
    assignedto: [{
        name: "John Robles",
        avatar: { src: avatar3 },
    }, {
        name: "Mary Gant",
        avatar: { src: avatar4 },
    }, {
        name: "Virgie Price",
        avatar: { src: avatar5 },
    }
    ],
    dueDate: '29 Apr, 2022',
    status: 'Completed',
    priority: "Medium"
}, {
    id: '8',
    checkedElem: false,
    todo: 'Datatable with jQuery cdn',
    assignedto: [{
        name: "Marian Angel",
        avatar: { src: avatar6 },
    }, {
        name: "Johnnie Walton",
        avatar: { src: avatar7 },
    }, {
        name: "Donna Weston",
        avatar: { src: avatar8 },
    }
    ],
    dueDate: '28 Apr, 2022',
    status: 'Pending',
    priority: "High"
}, {
    id: '9',
    checkedElem: false,
    todo: 'Profile Page Structure',
    assignedto: [{
        name: "Mary Gant",
        avatar: { src: avatar4 },
    }, {
        name: "Virgie Price",
        avatar: { src: avatar5 },
    }
    ],
    dueDate: '27 Apr, 2022',
    status: 'New',
    priority: "Low"
}, {
    id: '10',
    checkedElem: true,
    todo: 'Make a creating an account profile',
    assignedto: [{
        name: "John Robles",
        avatar: { src: avatar3 },
    }
    ],
    dueDate: '26 Apr, 2022',
    status: 'Completed',
    priority: "Medium"
}, {
    id: '11',
    checkedElem: true,
    todo: 'Change email option process',
    assignedto: [{
        name: "John Robles",
        avatar: { src: avatar3 },
    }, {
        name: "Anthony Mills",
        avatar: { src: avatar10 },
    }, {
        name: "Diego Norris",
        avatar: { src: avatar9 },
    }
    ],
    dueDate: '25 Apr, 2022',
    status: 'Completed',
    priority: "High"
}, {
    id: '12',
    checkedElem: false,
    todo: 'Brand Logo design',
    assignedto: [{
        name: "James Forbes",
        avatar: { src: avatar2 },
    }, {
        name: "Anthony Mills",
        avatar: { src: avatar10 },
    }, {
        name: "Diego Norris",
        avatar: { src: avatar9 },
    }
    ],
    dueDate: '25 Apr, 2022',
    status: 'New',
    priority: "Medium"
}, {
    id: '13',
    checkedElem: false,
    todo: 'Add Dynamic Contact List',
    assignedto: [{
        name: "Virgie Price",
        avatar: { src: avatar5 },
    }, {
        name: "Marian Angel",
        avatar: { src: avatar6 },
    }, {
        name: "Johnnie Walton",
        avatar: { src: avatar7 },
    }, {
        name: "Donna Weston",
        avatar: { src: avatar8 },
    }
    ],
    dueDate: '24 Apr, 2022',
    status: 'Inprogress',
    priority: "Low"
}, {
    id: '14',
    checkedElem: true,
    todo: 'Additional Calendar',
    assignedto: [{
        name: "Virgie Price",
        avatar: { src: avatar5 },
    }, {
        name: "Diego Norris",
        avatar: { src: avatar9 },
    }, {
        name: "Anthony Mills",
        avatar: { src: avatar10 },
    }
    ],
    dueDate: '23 Apr, 2022',
    status: 'Completed',
    priority: "Medium"
}, {
    id: '15',
    checkedElem: false,
    todo: 'Added Select2',
    assignedto: [{
        name: "Curtis Saenz",
        avatar: { src: avatar1 },
    }, {
        name: "John Robles",
        avatar: { src: avatar3 },
    }
    ],
    dueDate: '23 Apr, 2022',
    status: 'Pending',
    priority: "High"
}];

//modal simplebar imges
const todoimg = [
    {
        id: 1,
        avatar: { src: avatar2 },
        name: "James Forbes"
    },
    {
        id: 2,
        avatar: { src: avatar3 },
        name: "John Robles"
    },
    {
        id: 3,
        avatar: { src: avatar4 },
        name: "Mary Gant"
    },
    {
        id: 4,
        avatar: { src: avatar1 },
        name: "Curtis Saenz"
    },
    {
        id: 5,
        avatar: { src: avatar5 },
        name: "Virgie Price"
    },
    {
        id: 6,
        avatar: { src: avatar10 },
        name: "Anthony Mills"
    },
    {
        id: 7,
        avatar: { src: avatar6 },
        name: "Marian Angel"
    },
    {
        id: 8,
        avatar: { src: avatar7 },
        name: "Johnnie Walton"
    },
    {
        id: 9,
        avatar: { src: avatar8 },
        name: "Donna Weston"
    },
    {
        id: 10,
        avatar: { src: avatar9 },
        name: "Diego Norris"
    }
]

//  insights 

const insights = [
    { id: 1, img: "bi bi-bezier", name: "Reporting" },
    { id: 2, img: "bi bi-boxes", name: "General" },
    { id: 3, img: "bi bi-gem", name: "Upcoming Project" },
    { id: 4, img: "bi bi-puzzle", name: "Random" },
]

//  project 

const project = [
    { id: 1, img: "bi bi-bezier", name: "Steex" },
    { id: 2, img: "bi bi-boxes", name: "Judia" },
    { id: 3, img: "bi bi-gem", name: "Velzon" },
    { id: 4, img: "bi bi-puzzle", name: "Hybrix" },
]


export { todoList, todoimg, insights, project };