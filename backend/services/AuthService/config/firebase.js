

import {cert , initializeApp} from "firebase-admin/app"
import serviceAccount from "../ai-interviewer-50b2a-firebase-adminsdk-fbsvc-75294f1198.json" with {type:"json"};

const app = initializeApp({
  credential: cert(serviceAccount),
});

export default app