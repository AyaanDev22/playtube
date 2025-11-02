const express = require('express');
const { verifyUser } = require('../middlewares/Auth');
const { video_create, video_get, video_all, video_delete, video_channel, video_edit } = require('../controller/Video');
const uploads = require('../middlewares/multer');
const { attachChannel } = require('../middlewares/Channel');

const Video_Routes = express.Router();

// Create video
Video_Routes.post(
  '/video_create',
  verifyUser,
  attachChannel,
  uploads.fields([
    { name: "videourl", maxCount: 1 },
    { name: "videothumbnail", maxCount: 1 }
  ]),
  video_create
);


// Get single video
Video_Routes.get('/video/:id', verifyUser, video_get);

// Get all videos
Video_Routes.get('/videos', verifyUser, video_all);
Video_Routes.post('/video_edit/:id', verifyUser, uploads.fields([
    { name: "videourl", maxCount: 1 },
    { name: "videothumbnail", maxCount: 1 }
  ]), video_edit);
Video_Routes.get('/videochannel/:channelId', verifyUser, video_channel)
// Delete video (RESTful)
Video_Routes.delete('/video/:id', verifyUser, video_delete);

module.exports = Video_Routes;
