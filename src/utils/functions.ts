import { apiUrl } from "../services/cllient";
import axios from "axios";
import type {
  QuestCreate,
  PaymentData,
  UserInfoUpdate,
  UpdateQuest,
  NotificationCreate,
  ContractCount,
} from "./types";

export async function signIn(email: string, password: string) {
  try {
    const response = await axios.post(
      `${apiUrl}/auth/login`,
      {
        email,
        password,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    console.log("Login response:", response.data);

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }

    throw error;
  }
}

export async function signInGoogle() {
  try {
    const response = await axios.post(`${apiUrl}/auth/login/google`);

    window.location.href = response.data.url;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "GitHub login failed:",
        error.response?.data ?? error.message,
      );
    }
  }
}

export async function signInGithub() {
  try {
    const response = await axios.post(`${apiUrl}/auth/login/github`);

    window.location.href = response.data.url;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "GitHub login failed:",
        error.response?.data ?? error.message,
      );
    }
  }
}

export async function register(name: string, email: string, password: string) {
  const payload = {
    full_name: name,
    email: email,
    role: "client",
    password: password,
    skills: [""],
    rank: "",
    job_class: "",
    parties: "",
    wallet: 0,
  };
  try {
    const data = await axios.post(`${apiUrl}/auth/register/user`, payload);
    console.log(name, email, password);

    if (!data) {
      console.log("data unknown");
    }

    console.log(data);
    return data.data;
  } catch (error) {
    console.error("Error Signup: ", error);
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
  }
}

export async function registerAdventurer(
  name: string,
  email: string,
  job: string,
  skills: string[],
  password: string,
) {
  console.log(name, email, job, skills, password);
  const payload = {
    full_name: name,
    email: email,
    role: "adventurer",
    password: password,
    skills: skills,
    rank: "F",
    job_class: job,
    parties: "",
    wallet: 0,
  };
  try {
    const data = await axios.post(`${apiUrl}/auth/register/user`, payload);

    if (!data) {
      console.log("data unknown");
    }

    console.log(data);
    return data.data;
  } catch (error) {
    console.error("Error Signup: ", error);
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
  }
}

export async function getuser(token: string) {
  try {
    const response = await axios.get(`${apiUrl}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.data) {
      console.log("Unable to retrieve user info");
      alert("Unable to retrieve user info");
    }
    console.log("user info: ", response.data);

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
  }
}

export async function forgotPassword(email: string) {
  try {
    const res = await axios.post(`${apiUrl}/auth/forgot-password`, {
      email: email,
    });

    if (!res.data) {
      console.log("Unable to perform action");
      alert("Unable to perform action");
    }
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
  }
}

export async function resetPassword(password: string) {
  try {
    const res = await axios.post(`${apiUrl}/auth/reset-password`, {
      password: password,
    });

    if (!res.data) {
      console.log("Unable to perform action");
      alert("Unable to perform action");
    }
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
  }
}

export function shorten(text: string) {
  return text.length > 70 ? text.slice(0, 70) + "..." : text;
}

export async function getQuests(token: string) {
  try {
    const response = await axios.get(`${apiUrl}/quests`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.data) {
      console.log("No data to fetch");
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
    throw error;
  }
}

export async function getMyQuests(token: string) {
  try {
    const response = await axios.get(`${apiUrl}/quests/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.data) {
      console.log("No data to fetch");
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
    throw error;
  }
}

export async function createQuest(token: string, data: string) {
  try {
    const result = await axios.post(
      `${apiUrl}/quests/create`,
      {
        description: data,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!result.data) {
      console.log("Unable to create quest");
    }

    console.log("Proposal => ", result.data);
    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
  }
}

export async function addQuests(data: QuestCreate, token: string) {
  try {
    const response = await axios.post(`${apiUrl}/quests`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.data) {
      console.log("No data to fetch");
    }

    return response.data;
  } catch (error) {
    console.error("Error adding quests: ", error);
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
  }
}

export async function deleteQuest(id: number, token: string) {
  try {
    const result = await axios.delete(`${apiUrl}/quests/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      console.log("Could not delete quest");
      alert("Could not delete quest");
    }

    console.log("request: ", result.data);
    alert(result.data.message);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
    throw error;
  }
}

export async function updateQuestStatus(data: UpdateQuest, token: string) {
  try {
    const result = await axios.put(`${apiUrl}/quests`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      console.log("Unable to update quest");
    }

    alert(result.data.message);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
    throw error;
  }
}

export async function initialize_payment(email: string, price: number) {
  try {
    const result = await axios.post(`${apiUrl}/payment/`, {
      email: email,
      amount: price,
    });
    // testing
    if (!result.data) console.log("Payment invalid");

    const { authorizationUrl } = result.data;

    console.log("Payment => ", result.data);

    window.location.href = authorizationUrl;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.message,
      );
      alert(error.message);
    }
  }
}

export async function verify_payment(reference: string) {
  try {
    const result = await axios.get(`${apiUrl}/payment/verify`, {
      params: {
        reference: reference,
      },
    });

    console.log("Verification response:", result.data);

    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }

    throw error;
  }
}

export async function save_payment(data: PaymentData, token: string) {
  try {
    const result = await axios.post(`${apiUrl}/payment/save`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("Payment Save Successfully => ", result.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
  }
}

export async function getAdventurers(token: string) {
  try {
    const result = await axios.get(`${apiUrl}/users/ranking`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      alert("No adventurers found...");
    }

    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
  }
}

export async function getNotifications(token: string) {
  try {
    const result = await axios.get(`${apiUrl}/notification`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      console.log("No notification data found");
    }

    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function addNotification(data: NotificationCreate, token: string) {
  try {
    const result = await axios.post(`${apiUrl}/notification`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      console.log("Unable to add notification");
    }

    console.log(result.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function updateNotification(token: string) {
  try {
    const result = await axios.put(
      `${apiUrl}/notification`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!result.data) {
      console.log("Unable to add notification");
    }

    console.log(result.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function updateNotifcationRead(token: string) {
  try {
    const result = await axios.put(`${apiUrl}/notification/read`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      console.log("Unable to update notification");
    }

    alert(result.data.message);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function changingPassword(password: string, token: string) {
  try {
    const result = await axios.put(`${apiUrl}/auth/password`, password, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      console.log("Could not update password");
    }

    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function updateBankInfo(
  acct: string,
  name: string,
  token: string,
) {
  try {
    const result = await axios.put(
      `${apiUrl}/auth/bank`,
      {
        account_number: acct,
        bank_name: name,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!result.data) {
      console.log("Could not update bank information");
    }

    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function updateProfileInfo(data: UserInfoUpdate, token: string) {
  try {
    const result = await axios.put(`${apiUrl}/auth/me`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      console.log("No data saved");
    }

    console.log(result.data);

    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function gettingContract(token: string) {
  try {
    const result = await axios.get(`${apiUrl}/contracts`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      console.log("Unable to get COntracts");
      return [];
    }

    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function getAdContract(
  id: string,
  token: string,
): Promise<ContractCount[] | null> {
  try {
    const result = await axios.get(`${apiUrl}/contracts/adventurer/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) {
      console.log("Unable to get data...");
    }

    console.log("contract count: ", result.data);

    return result.data.data ?? [];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function updateContract(token: string) {
  try {
    const result = await axios.put(`${apiUrl}/contract`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!result.data) console.log("Unable to update contract");

    alert(result.data.message);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export async function deliveryOptions(
  id: string,
  user_id: string,
  token: string,
  file?: File,
  link?: string,
) {
  try {
    const formData = new FormData();
    formData.append("id", id);
    formData.append("user_id", user_id);
    formData.append("message", "Your contract has been completed");
    formData.append("read", "false");
    formData.append("action", "write");
    formData.append("mode", "delivery");
    if (file) {
      formData.append("file", file);
      console.log("file is involved...");
    } else if (link) {
      formData.append("link", link);
      console.log("link is involved...");
    }

    const response = await axios.post(
      `${apiUrl}/contracts/complete`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!response.data) {
      console.log("Unable to make delivery");
    }

    console.log("Delivery Status: ", response.data);

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
}

export const escrowPayment = async (
  reward: number,
  token: string,
  bank_code?: string,
) => {
  try {
    const result = await axios.post(
      `${apiUrl}/payment/escrow`,
      {
        amount: reward,
        bank_code: bank_code,
        // bank code
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!result.data) {
      console.log("");
    }

    alert(result.data.message);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "API request failed:",
        error.response?.status,
        error.response?.data,
        error.message,
      );

      alert(error.response?.data?.detail || error.message);
    }
    throw error;
  }
};
