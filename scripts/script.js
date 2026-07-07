document.addEventListener("DOMContentLoaded", () => {
  const userName = document.getElementById("userName");
  const searchBtn = document.getElementById("search-btn");
  const form = document.getElementById("form");
  const showDataBox = document.getElementById("show-data-box");
  const loader = document.getElementById("loader-section");
  const monthList = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "June",
    "July",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  form.addEventListener("submit", async (e) => {
    showDataBox.textContent = "";
    e.preventDefault();

    try {
      if (userName.value === "") return showEmpty();

      let username = userName.value;
      let url = `https://api.github.com/users/${username}`;

      loaderShow();
      const response = await fetch(url);

      if (response.status === 404) {
        showData("404");
        if (!response.ok) {
          userName.value = "";
          throw new Error("something Went wrong.");
        }
      } else {
        if (!response.ok) {
          userName.value = "";
          throw new Error("something Went wrong.");
        }
        let data = await response.json();

        showData(data);
      }

      userName.value = "";
    } catch (error) {
      loaderHide();
    } finally {
      loaderHide();
    }
  });

  function showData(data) {
    // console.log(profilePic);

    loaderHide();
    if (data === "404") {
      let div = document.createElement("div");
      div.innerHTML = `
        <h2 class="notHasData text-mono text-center">User not found!please type valid username</h2>
        `;
      showDataBox.classList.remove("hidden");
      showDataBox.classList.add("block");
      showDataBox.appendChild(div);
    } else {
      const joinDate = new Date(data.created_at);
      const day = joinDate.getDate();
      const month = monthList[joinDate.getMonth()];
      const year = joinDate.getFullYear();

      let bio;
      let address;
      let twitter;
      let company;
      let twitterError;
      let twitterMessage;
      let companyError;
      let companyMessage;
      let addressError;
      let addressMessage;

      //bio handle
      if (data.bio == null) {
        bio = "This  profile has no bio";
      } else {
        bio = data.bio;
      }

      //address handle
      if (data.location == null) {
        address = "Not Available";
        addressMessage = "notHasData";
        addressError = "notHasData";
      } else {
        address = data.location;
        addressMessage = "hasData";
        addressError = "text-white ";
      }

      //company handle
      if (data.company == null) {
        company = "Not Available";
        companyMessage = "notHasData";
        companyError = "notHasData";
      } else {
        company = data.company;
        companyMessage = "hasData";
        companyError = "text-white";
      }

      //twitter handle
      if (data.twitter_username == null) {
        twitter = "Not Available";
        twitterMessage = "notHasData";
        twitterError = "notHasData";
      } else {
        twitter = data.twitter_username;
        twitterMessage = "hasData";
        twitterError = "text-white";
      }

      let div = document.createElement("div");
      div.classList.add("info-box");

      div.innerHTML = `
     <div class="max-w-[120px] w-full">
              <a
                href="${data.avatar_url}"
                target="_blank"
              >
                <img
                  src="${data.avatar_url}"
                  alt="Profile Pic"
                  class="w-full rounded-full object-cover"
                />
              </a>
            </div>

            <div class="w-full flex flex-col gap-8">
              <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center">
                  <h2
                    class="text-white text-lg cursor-pointer font-medium font-mono"
                  >
                    ${data.name}
                  </h2>
                  <p class="text-[#77889D] font-mono text-xs hover:text-gray-300 cursor-pointer">
                  Joined ${day} ${month}, ${year}
                  </p>
                </div>

                <a href="${data.html_url}" class="text-blue-600 font-mono text-xs hover:underline"
                  >@${data.login}</a
                >

                <p class="text-[#B0BDD4]/50 font-mono hover:text-gray-300 cursor-pointer">
                  ${bio}
                </p>
              </div>

              <div
                class="flex justify-between items-center font-mono bg-[#0B012E] rounded-xl py-1 px-4"
              >
                <div class="flex flex-col items-start">
                  <p class="text-[#BCB0D1] text-sm hover:text-white cursor-pointer peer-hover:text-white ">Repos</p>
                  <p class="font-bold text-white peer cursor-pointer">${data.public_repos}</p>
                </div>
                <div class="flex flex-col items-center">
                  <p class="text-[#BCB0D1] text-sm hover:text-white cursor-pointer peer-hover:text-white">Followers</p>
                  <p class="font-bold text-white peer cursor-pointer">${data.followers}</p>
                </div>
                <div class="flex flex-col items-center">
                  <p class="text-[#BCB0D1] text-sm hover:text-white cursor-pointer peer-hover:text-white">Followings</p>
                  <p class="font-bold text-white peer cursor-pointer">${data.following}</p>
                </div>
              </div>

              <div class="grid sm:grid-cols-2 grid-cols-1 gap-8">
                <div class="flex items-center gap-4  font-mono">
                  <i class="fa-solid fa-location-dot ${addressError} peer  text-2xl"></i>
                  <p class="text-base   wrap-anywhere ${addressMessage} m">
                    ${address}
                  </p>
                </div>
                <a href="${twitter}" class="flex items-center gap-4  font-mono">
                  <i class="fa-brands fa-x-twitter text-2xl ${twitterError}  peer"></i>
                  <p
                    class="text-base ${twitterMessage}"
                  >
                    ${twitter}
                  </p>
                </a>

                <a href="${data.html_url}" class="flex items-center gap-4 text-white font-mono">
                  <i class="fa-brands fa-github text-2xl peer"></i>
                  <p
                    class="text-base text-wrap text-gray-300 hover:text-blue-500 peer-hover:text-blue-500"
                  >
                    GitHub
                  </p>
                </a>

                <div class="flex items-center gap-4  font-mono">
                  <i class="fa-solid fa-building ${companyError} peer text-2xl"></i>
                  <p class="text-base wrap-anywhere ${companyMessage}">
                    ${company}
                  </p>
                </div>
              </div>

            </div>
    `;
      showDataBox.classList.remove("hidden");
      showDataBox.classList.add("block");
      showDataBox.appendChild(div);
    }
  }

  function showEmpty() {
    loaderHide();
    let div = document.createElement("div");
    div.innerHTML = `
        <h2 class="text-red-400  text-mono text-center">Please enter a username...</h2>
        `;
    showDataBox.classList.remove("hidden");
    showDataBox.classList.add("block");
    showDataBox.appendChild(div);
  }

  function loaderShow() {
    showDataBox.classList.add("hidden");
    loader.classList.remove("hidden");
    loader.classList.add("block");
  }
  function loaderHide() {
    loader.classList.remove("block");
    loader.classList.add("hidden");
  }
});
