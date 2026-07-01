import { BASE_URL, TOKEN } from "../config";

export async function log(
  stack,
  level,
  packageName,
  message
) {

  try {

    await fetch(`${BASE_URL}/logs`, {

      method: "POST",

      headers: {

        "Content-Type": "application/json",

        Authorization: `Bearer ${TOKEN}`

      },

      body: JSON.stringify({

        stack,

        level,

        package: packageName,

        message

      })

    });

  }

  catch (error) {

    console.log(error);

  }

}