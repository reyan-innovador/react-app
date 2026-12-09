import React, { useState, useEffect } from "react";

const FacebookPosts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Function to fetch Facebook page posts
    const fetchPosts = async () => {
      try {
        const pageId = "100080267735641";
        const accessToken =
          "EAAJ6dDndQAMBOyEa2fqab6D8wM4oWZBkZBuxyhCmtqpxr6OsfHEqx4sImEe0fZByRtUFxnqsYI8ClysZABOebzvIndQDTSmzoOw7Qzti4ZBj32s9frZADfUyxJsXpIGfpl226uI0zkDhFriZCJildgVOgCwaLQtxPP10OI0bpRUOc3ZAus5bra4Nnz7N5TGBYI8B6Tm2dMgnE44V5YqZBbP0SJtYZD";

        const response = await fetch(
          `https://graph.facebook.com/v18.0/${pageId}/feed?access_token=${accessToken}`,
          { method: "GET" }
        );

        if (response) {
          const data = await response.json();
          setPosts(data);
          console.log(data, "POST");
        } else {
          console.error("Failed to fetch data");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div>
      <h1>Facebook Page Posts</h1>
      <div
        class="fb-like"
        data-share="true"
        data-width="450"
        data-show-faces="true"
      ></div>
    </div>
  );
};

export default FacebookPosts;
