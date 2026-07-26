const fs = require('fs');
let code = fs.readFileSync('firestore.rules', 'utf8');

const newRule = `    function isValidBookmark(data) {
      return data.keys().hasAll(['chapterId', 'userId', 'createdAt'])
        && data.keys().size() == 3
        && data.chapterId is string && data.chapterId.size() <= 128
        && data.userId is string && data.userId.size() <= 128
        && data.createdAt is number;
    }

    match /users/{userId}/bookmarks/{bookmarkId} {
      allow read: if isValidId(userId) && isOwner(userId);
      allow create: if isValidId(userId) && isOwner(userId)
                    && isValidBookmark(incoming())
                    && incoming().userId == userId
                    && exists(/databases/$(database)/documents/chapters/$(incoming().chapterId));
      allow delete: if isValidId(userId) && isValidId(bookmarkId) && isOwner(userId);
    }

    function isValidReadChapter(data) {
      return data.keys().hasAll(['chapterId', 'userId', 'readAt'])
        && data.keys().size() == 3
        && data.chapterId is string && data.chapterId.size() <= 128
        && data.userId is string && data.userId.size() <= 128
        && data.readAt is number;
    }

    match /users/{userId}/readChapters/{chapterId} {
      allow read: if isValidId(userId) && isOwner(userId);
      allow create, update: if isValidId(userId) && isOwner(userId)
                    && isValidReadChapter(incoming())
                    && incoming().userId == userId
                    && incoming().chapterId == chapterId
                    && exists(/databases/$(database)/documents/chapters/$(incoming().chapterId));
      allow delete: if isValidId(userId) && isValidId(chapterId) && isOwner(userId);
    }
  }
}
`;

code = code.replace(
  /    function isValidBookmark\(data\) {[\s\S]*?  }\n}/,
  newRule
);

fs.writeFileSync('firestore.rules', code);
