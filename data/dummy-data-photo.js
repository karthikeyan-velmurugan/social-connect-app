const DUMMY_VALUES_PHOTO = [
  {
    id: 0,
    poster: require("../assets/poster/01.jpg"),
    user: {
      username: "username1",
      description:
        "An array of colors that represent stops in the gradient. At least two colors are required (otherwise it's not a gradient, it's just a fill!).",
      music: "music 1",
      avatar: require("../assets/avatar/01.jpg"),
    },
    count: {
      like: "1.1M",
      comment: "4080",
      share: "2800",
    },
  },
  {
    id: 1,
    poster: require("../assets/poster/02.jpg"),
    user: {
      username: "username2",
      description:
        "start An array of [x, y] where x and y are floats. They represent the position that the gradient starts at, as a fraction of the overall size of the gradient.",
      music: "music 2",
      avatar: require("../assets/avatar/02.jpg"),
    },
    count: {
      like: "380K",
      comment: "2388",
      share: "535",
    },
  },
  {
    id: 2,
    poster: require("../assets/poster/03.jpg"),
    user: {
      username: "username3",
      description: "Test Description",
      music: "music 3",
      avatar: require("../assets/avatar/02.jpg"),
    },
    count: {
      like: "380K",
      comment: "2388",
      share: "535",
    },
  },
];

export default DUMMY_VALUES_PHOTO;
