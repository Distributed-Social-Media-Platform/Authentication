import http from 'k6/http';
import { check, sleep } from 'k6';

const AUTH_URL = 'http://ad86e4d0276f649f99b9001bd47d7fb2-1537917877.eu-west-1.elb.amazonaws.com';
const POST_URL = 'http://ab01db7070e7449539e7ad168fbe4855-1647301746.eu-west-1.elb.amazonaws.com:3001';
const FEED_URL = 'http://a7fda7a9292754736b409e9b5e427af4-42647530.eu-west-1.elb.amazonaws.com';

// 100 users
// export const options = {
//   stages: [
//     { duration: '30s', target: 50 },
//     { duration: '1m',  target: 100 },
//     { duration: '30s', target: 0 },
//   ],
// };

// 500 users
// export const options = {
//   stages: [
//     { duration: '30s', target: 100 },
//     { duration: '1m',  target: 500 },
//     { duration: '30s', target: 0 },
//   ],
// };

// 1000 users
export const options = {
  stages: [
    { duration: '30s', target: 100 },
    { duration: '1m',  target: 500 },
    { duration: '1m',  target: 1000 },
    { duration: '30s', target: 0 },
  ],
};

// export const options = {
//   stages: [
//     { duration: '30s', target: 500 },
//     { duration: '30s', target: 1000 },
//     { duration: '30s', target: 1500 },
//     { duration: '30s', target: 2000 },
//     { duration: '1m', target: 2500 },
//     { duration: '30s', target: 0 },
//   ],
// };

export function setup() {
  const users = [];
  for (let i = 0; i < 10; i++) {
    const email = `preload_${i}_${Date.now()}@test.com`;
    const password = '123456';
    const reg = http.post(`${AUTH_URL}/register`,
      JSON.stringify({ email, password }),
      { headers: { 'Content-Type': 'application/json' } }
    );
    const userId = JSON.parse(reg.body).user_id;
    users.push({ email, password, userId });
  }
  return users;
}

export default function (users) {
  const scenario = Math.random();

  if (scenario < 0.3) {
    const email = `user_${__VU}_${__ITER}_${Date.now()}@test.com`;
    const password = '123456';

    const registerRes = http.post(`${AUTH_URL}/register`,
      JSON.stringify({ email, password }),
      { headers: { 'Content-Type': 'application/json' } }
    );
    check(registerRes, { 'register 201': (r) => r.status === 201 });

    sleep(1);

    const loginRes = http.post(`${AUTH_URL}/login`,
      JSON.stringify({ email, password }),
      { headers: { 'Content-Type': 'application/json' } }
    );
    const loginOk = check(loginRes, { 'login 200': (r) => r.status === 200 });
    if (!loginOk) return;

    const token = JSON.parse(loginRes.body).token;
    const userId = JSON.parse(registerRes.body).user_id;
    const authHeaders = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    };

    const postRes = http.post(`${POST_URL}/posts`,
      JSON.stringify({ content: `Post by ${email}` }),
      authHeaders
    );
    check(postRes, { 'create post 201': (r) => r.status === 201 });

    sleep(1);

    const feedRes = http.get(`${FEED_URL}/feed/${userId}`, authHeaders);
    check(feedRes, { 'get feed 200': (r) => r.status === 200 });

  } else if (scenario < 0.7) {
    const user = users[Math.floor(Math.random() * users.length)];

    const loginRes = http.post(`${AUTH_URL}/login`,
      JSON.stringify({ email: user.email, password: user.password }),
      { headers: { 'Content-Type': 'application/json' } }
    );
    const loginOk = check(loginRes, { 'login 200': (r) => r.status === 200 });
    if (!loginOk) return;

    const token = JSON.parse(loginRes.body).token;
    const authHeaders = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    };

    sleep(1);

    // Fixed: use the actual user's ID instead of hardcoded 1
    const feedRes = http.get(`${FEED_URL}/feed/${user.userId}`, authHeaders);
    check(feedRes, { 'get feed 200': (r) => r.status === 200 });

  } else {
    const user = users[Math.floor(Math.random() * users.length)];

    const loginRes = http.post(`${AUTH_URL}/login`,
      JSON.stringify({ email: user.email, password: user.password }),
      { headers: { 'Content-Type': 'application/json' } }
    );
    const loginOk = check(loginRes, { 'login 200': (r) => r.status === 200 });
    if (!loginOk) return;

    const token = JSON.parse(loginRes.body).token;

    const validateRes = http.get(`${AUTH_URL}/validate`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    check(validateRes, { 'validate 200': (r) => r.status === 200 });
  }

  sleep(Math.random() * 2 + 1);
}