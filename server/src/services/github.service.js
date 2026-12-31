const GITHUB_API_URL = process.env.GITHUB_API_URL;
const GITHUB_USERNAME = process.env.GITHUB_USERNAME;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

const fetchGitHubProfile = async () => {
  if (!GITHUB_API_URL || !GITHUB_USERNAME) {
    throw new Error("GitHub configuration is missing");
  }

  const response = await fetch(`${GITHUB_API_URL}/users/${GITHUB_USERNAME}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(GITHUB_TOKEN && {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
      }),
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub API request failed: ${response.status}`);
  }

  const profile = await response.json();

  return {
    username: profile.login,
    name: profile.name,
    avatarUrl: profile.avatar_url,
    bio: profile.bio,
    publicRepos: profile.public_repos,
    followers: profile.followers,
    following: profile.following,
    profileUrl: profile.html_url,
  };
};

const fetchGitHubActivity = async () => {
  if (!GITHUB_API_URL || !GITHUB_USERNAME) {
    throw new Error("GitHub configuration is missing");
  }

  const response = await fetch(
    `${GITHUB_API_URL}/users/${GITHUB_USERNAME}/events/public?per_page=100`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        ...(GITHUB_TOKEN && {
          Authorization: `Bearer ${GITHUB_TOKEN}`,
        }),
      },
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub activity request failed: ${response.status}`);
  }

  const events = await response.json();

  const dailyActivity = {};

  events.forEach((event) => {
    if (event.type !== "PushEvent") return;

    const date = event.created_at.split("T")[0];

    dailyActivity[date] = (dailyActivity[date] || 0) + 1;
  });

  return {
    totalPushEvents: events.filter((event) => event.type === "PushEvent")
      .length,
    dailyActivity,
  };
};

module.exports = {
  fetchGitHubProfile,
  fetchGitHubActivity,
};
