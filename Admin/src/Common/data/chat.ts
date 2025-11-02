// image
import vid1 from "assets/images/chat/video-1.jpg";
import vid2 from "assets/images/chat/video-2.jpg";
import vid3 from "assets/images/chat/video-3.jpg";
import vid4 from "assets/images/chat/video-4.jpg";


// modal
import avatar1 from "assets/images/users/avatar-1.jpg";
import avatar2 from "assets/images/users/avatar-2.jpg";
import avatar3 from "assets/images/users/avatar-3.jpg";
import avatar4 from "assets/images/users/avatar-4.jpg";
import avatar5 from "assets/images/users/avatar-5.jpg";
import avatar6 from "assets/images/users/avatar-6.jpg";
import avatar7 from "assets/images/users/avatar-7.jpg"
import avatar8 from "assets/images/users/avatar-8.jpg"
import avatar10 from "assets/images/users/avatar-10.jpg"

import userImage from "assets/images/users/multi-user.jpg"


// Single Chat

const chatdata = [
  {
    chates: [
      {
        id: 1,
        name: 'Joel Bird',
        message: 'Good morning',
        date: '23 May',
        avatar: avatar2,
        unreadMessages: 0,
        status: 'Online',
      },
      {
        id: 2,
        name: 'Chelsea Onslow',
        message: 'Awesome, Looking forward to it.',
        date: '18 May',
        avatar: avatar3,
        unreadMessages: 8,
        status: 'Online',
        badge: 8
      },
      {
        id: 3,
        name: 'Julian Barkman',
        message: 'Very satisfying service!😍😍',
        date: '16 May',
        logo: "JB",
        unreadMessages: 8,
        status: 'away',
      },
      {
        id: 4,
        name: 'Gabriel Mactier',
        message: 'Can i change the shipping address?',
        date: '07 May',
        avatar: avatar4,
        unreadMessages: 8,
        status: 'Online',
      },
      {
        id: 5,
        name: 'Nicholas Lea',
        message: 'Would love to see some pictures 🤗',
        date: '29 April',
        avatar: avatar5,
        unreadMessages: 8,
        status: 'Online',
        badge: 5
      },
      {
        id: 6,
        name: 'Alyssa Dame',
        message: 'How fast is the shipping? let me know :)',
        date: '21 April',
        avatar: avatar6,
        unreadMessages: 8,
        status: 'away',
        badge: 2
      },
      {
        id: 7,
        name: 'Brock Monds',
        message: 'WOWW!! yes that would be amezingly awesome!',
        date: '14 April',
        logo: "BM",
        unreadMessages: 8,
        status: 'Online',
      },
      {
        id: 8,
        name: 'Bella McLucas',
        message: 'Hey Sophia! I was just wondering if you have had time to go over the new revisions for the upcoming plan.',
        date: '06 April',
        logo: "BM",
        unreadMessages: 8,
        status: 'away',
      },
      {
        id: 9,
        name: 'Phillipp Sanger',
        message: 'Hey Sophia! I was just wondering if you have had time to go over the new revisions for the upcoming plan.',
        date: '06 April',
        avatar: avatar7,
        unreadMessages: 8,
        status: 'away',
      },
    ]
  },
  {
    connection: [
      {
        id: 1,
        name: "Admin & Dashboard",
        unReadMessage: 7,
        image: userImage,
        isconnection: true
      },
      {
        id: 2,
        name: "General",
        image: userImage,
        isconnection: true
      },
      {
        id: 3,
        name: "Judia",
        unReadMessage: 3,
        image: userImage,
        isconnection: true
      },
      {
        id: 4,
        name: "Judia - Admin & Dashboard",
        image: userImage,
        isconnection: true
      },
      {
        id: 5,
        name: "Reporting",
        image: userImage,
        isconnection: true
      },
    ]
  }
];

const channeldata = [
  {
    id: 1,
    roomId: 1,
    name: "Admin & Dashboard",
    unReadMessage: 7,
    image: userImage,
    isTyping: true,
    createdAt: "09:07 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning Everyone", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      { id: 3, from_id: 2, to_id: 1, msg: "Yeah everything is fine, Our next meeting tomorrow at 10.00 am AM", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 4, from_id: 2, to_id: 1, msg: "Wow that's great", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 5, from_id: 1, to_id: 2, has_dropDown: true, msg: "@Jean Berwick, Please Assign AB-123 to me", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      { id: 6, from_id: 2, to_id: 1, msg: "Okay, Sure", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
    ]
  },
  {
    id: 2,
    name: "General",
    image: userImage,
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning Everyone", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
    ]
  },
  {
    id: 3,
    name: "Judia",
    unReadMessage: 3,
    image: userImage,
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning Everyone", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
    ]
  },
  {
    id: 4,
    name: "Judia - Admin & Dashboard",
    image: userImage,
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning Everyone", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      { id: 3, from_id: 2, to_id: 1, msg: "Yeah everything is fine, Our next meeting tomorrow at 10.00 am AM", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 4, from_id: 2, to_id: 1, msg: "Wow that's great", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
    ]
  },
  {
    id: 5,
    name: "Reporting",
    image: userImage,
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning Everyone", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      { id: 3, from_id: 2, to_id: 1, msg: "Yeah everything is fine, Our next meeting tomorrow at 10.00 am AM", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
    ]
  },
];

const messages = [
  {
    id: 1,
    roomId: 1,
    name: "Joel Bird",
    status: "Online",
    isTyping: true,
    createdAt: "09:07 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning 😊", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      {
        id: 3, from_id: 2, to_id: 1, msg: "Vote for the meeting guys, when is the best time ?", has_dropDown: true, has_images: [], has_files: [], datetime: "09:10 am",
        has_voting: [{
          progess: [{ title: "10:58 AM", progressbar: "75" }, { title: "02:30 PM", progressbar: "25" }]
        }],
        has_reactEmoji: [{ reactIcon: "👍", reactNum: "46" }, { reactIcon: "👎", reactNum: "7" },
        { reactIcon: "🧐", reactNum: "13" }], isReplied: 2
      },
      { id: 4, from_id: 1, to_id: 2, has_dropDown: true, msg: "Awesome! Thanks. I'll look at this today.", has_images: [], has_files: [], datetime: "09:11 am", isReplied: 1, has_reactEmoji: [] },
      { id: 5, from_id: 2, to_id: 1, has_dropDown: true, msg: "Incoming Calling...", has_images: [], has_files: [], datetime: "10:30 am", isReplied: 2, has_reactEmoji: [], isIncomingCall: true }
    ]
  },
  {
    id: 2,
    roomId: 2,
    name: "Chelsea Onslow",
    status: "Online",
    isTyping: true,
    createdAt: "09:08 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning 😊", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      { id: 3, from_id: 2, to_id: 2, has_dropDown: true, msg: "Awesome! Thanks. I'll look at this today.", has_images: [], has_files: [], datetime: "09:11 am", isReplied: 1, has_reactEmoji: [] },
      { id: 4, from_id: 1, to_id: 1, has_dropDown: true, msg: "Incoming Calling...", has_images: [], has_files: [], datetime: "10:30 am", isReplied: 2, has_reactEmoji: [], isIncomingCall: true }
    ]
  },
  {
    id: 3,
    roomId: 3,
    name: "Julian Barkman",
    status: null,
    isTyping: true,
    createdAt: "09:07 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning 😊", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      {
        id: 3, from_id: 2, to_id: 1, msg: "Vote for the meeting guys, when is the best time ?", has_dropDown: true, has_images: [], has_files: [], datetime: "09:10 am",
        has_voting: [{
          progess: [{ title: "10:58 AM", progressbar: "75" }, { title: "02:30 PM", progressbar: "25" }]
        }],
        has_reactEmoji: [{ reactIcon: "👍", reactNum: "46" }, { reactIcon: "👎", reactNum: "7" },
        { reactIcon: "🧐", reactNum: "13" }], isReplied: 2
      },
      { id: 4, from_id: 1, to_id: 2, has_dropDown: true, msg: "Awesome! Thanks. I'll look at this today.", has_images: [], has_files: [], datetime: "09:11 am", isReplied: 1, has_reactEmoji: [] },
    ]
  },
  {
    id: 4,
    roomId: 4,
    name: "Gabriel Mactier",
    status: "Online",
    isTyping: true,
    createdAt: "09:07 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning 😊", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
    ]
  },
  {
    id: 5,
    roomId: 5,
    name: "Nicholas Lea",
    status: "Online",
    isTyping: true,
    createdAt: "09:07 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning 😊", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      { id: 3, from_id: 1, to_id: 2, has_dropDown: true, msg: "Awesome! Thanks. I'll look at this today.", has_images: [], has_files: [], datetime: "09:11 am", isReplied: 1, has_reactEmoji: [] },
    ]
  },
  {
    id: 6,
    roomId: 6,
    name: "Alyssa Dame",
    status: "Online",
    isTyping: true,
    createdAt: "09:07 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning 😊", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      {
        id: 3, from_id: 2, to_id: 1, msg: "Vote for the meeting guys, when is the best time ?", has_dropDown: true, has_images: [], has_files: [], datetime: "09:10 am",
        has_voting: [{
          progess: [{ title: "10:58 AM", progressbar: "75" }, { title: "02:30 PM", progressbar: "25" }]
        }],
        has_reactEmoji: [{ reactIcon: "👍", reactNum: "46" }, { reactIcon: "👎", reactNum: "7" },
        { reactIcon: "🧐", reactNum: "13" }], isReplied: 2
      },
      { id: 4, from_id: 1, to_id: 2, has_dropDown: true, msg: "Awesome! Thanks. I'll look at this today.", has_images: [], has_files: [], datetime: "09:11 am", isReplied: 1, has_reactEmoji: [] },
      { id: 5, from_id: 2, to_id: 1, has_dropDown: true, msg: "Incoming Calling...", has_images: [], has_files: [], datetime: "10:30 am", isReplied: 2, has_reactEmoji: [], isIncomingCall: true }
    ]
  },
  {
    id: 7,
    roomId: 7,
    name: "Brock Monds",
    status: null,
    isTyping: true,
    createdAt: "09:07 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning 😊", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      { id: 3, from_id: 2, to_id: 1, has_dropDown: true, msg: "Incoming Calling...", has_images: [], has_files: [], datetime: "10:30 am", isReplied: 2, has_reactEmoji: [], isIncomingCall: true }
    ]
  },
  {
    id: 8,
    roomId: 8,
    name: "Bella McLucas",
    status: "Online",
    isTyping: true,
    createdAt: "09:07 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning 😊", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
    ]
  },
  {
    id: 9,
    roomId: 9,
    name: "Phillipp Sanger",
    status: "Online",
    isTyping: true,
    createdAt: "09:07 am",
    usermessages: [
      { id: 1, from_id: 2, to_id: 1, msg: "Good morning 😊", has_dropDown: true, has_images: [], has_files: [], datetime: "09:07 am", isReplied: 2, has_reactEmoji: [] },
      { id: 2, from_id: 1, to_id: 2, has_dropDown: true, msg: "Good morning, How are you? What about our next meeting?", has_images: [], has_files: [], datetime: "09:08 am", isReplied: 1, has_reactEmoji: [] },
      {
        id: 3, from_id: 2, to_id: 1, msg: "Vote for the meeting guys, when is the best time ?", has_dropDown: true, has_images: [], has_files: [], datetime: "09:10 am",
        has_voting: [{
          progess: [{ title: "10:58 AM", progressbar: "75" }, { title: "02:30 PM", progressbar: "25" }]
        }],
        has_reactEmoji: [{ reactIcon: "👍", reactNum: "46" }, { reactIcon: "👎", reactNum: "7" },
        { reactIcon: "🧐", reactNum: "13" }], isReplied: 2
      },
      { id: 4, from_id: 1, to_id: 2, has_dropDown: true, msg: "Awesome! Thanks. I'll look at this today.", has_images: [], has_files: [], datetime: "09:11 am", isReplied: 1, has_reactEmoji: [] },
      { id: 5, from_id: 2, to_id: 1, has_dropDown: true, msg: "Incoming Calling...", has_images: [], has_files: [], datetime: "10:30 am", isReplied: 2, has_reactEmoji: [], isIncomingCall: true }
    ]
  },
]


// Video-Conference

const video1 = [
  {
    id: 1,
    name: 'Jennifer',
    picture: vid1
  },
  {
    id: 2,
    name: 'Alyssa',
    picture: vid2
  },
  {
    id: 3,
    name: 'Phillipp',
    picture: vid3
  },
  {
    id: 4,
    name: 'Nicholas',
    picture: vid4,
    isCanvas: true
  },
];

const modaldata = [
  { id: 1, name: 'Nancy Martino', avatar: avatar2 },
  { id: 2, name: 'Henry Baird', logo: "HB", color: "danger" },
  { id: 3, name: 'Frank Hook', avatar: avatar3 },
  { id: 4, name: 'Jennifer Carter', avatar: avatar4 },
  { id: 5, name: 'Alexis Clarke', logo: "AC", color: "success" },
  { id: 6, name: 'Joseph Parker', avatar: avatar7 },
]

const memberdata = [
  { id: 1, name: 'Tonya Noble', avatar: avatar10 },
  { id: 2, name: 'Thomas Taylor', avatar: avatar8 },
  { id: 3, name: 'Nancy Martino', avatar: avatar2 },
];

const offcanvasdata = [
  { id: 1, icon: "danger", head: "App pages.zip", size: "2.5 MB" },
  { id: 2, icon: "secondary", head: "Judia admin.ppt", size: "2.4 MB" },
  { id: 3, icon: "warning", head: "Images.zip", size: "1.2 MB" },
  { id: 4, icon: "success", head: "bg-pattern.png", size: "2.97 MB" },
  { id: 5, icon: "primary", head: "steex-demo.png", size: "0.87 MB" },
]

const videoChat = [
  { id: 1, img: avatar5, msg: "Good morning 😊", name: "Nicholas" },
  { id: 2, img: avatar1, msg: "Hope all guys joined the meeting right?", name: "Jennifer" },
  { id: 3, img: avatar3, msg: "Yes, Ma'am.", name: "Alyssa" },
  { id: 4, img: avatar10, msg: "Joined", name: "Phillip" },
  { id: 5, img: avatar1, msg: "Cool, Let's start the meet.", name: "Jennifer" },
]

export { chatdata, channeldata, messages, video1, modaldata, memberdata, offcanvasdata, videoChat }