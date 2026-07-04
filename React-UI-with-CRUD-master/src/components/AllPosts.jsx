import React, { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";

import {
  Box,
  Card,
  Grid,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import axios from "axios";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const [query, setQuery] = useState("");
  const [post, setPost] = useState([]);
  const navigate = useNavigate();

  const handleEdit = (id) => {
    navigate("/edit", { state: { id } });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/jobPost/${id}`);
      setPost(post.filter((p) => p.postID !== id));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/jobPosts/keyword/${query}`
        );
        setPost(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchInitialPosts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/jobPosts"
        );
        setPost(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    if (query.length === 0) {
      fetchInitialPosts();
    } else if (query.length > 2) {
      fetchPosts();
    }
  }, [query]);

  return (
    <>
      <Grid container spacing={2} sx={{ margin: "2%" }}>
        <Grid item xs={12} md={12} lg={12}>
          <Box>
            <TextField
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              placeholder="Search..."
              sx={{ width: "75%", padding: "2% auto" }}
              fullWidth
              onChange={(e) => setQuery(e.target.value)}
            />
          </Box>
        </Grid>

        {post.map((p) => (
          <Grid key={p.postID} item xs={12} md={6} lg={4}>
            <Card
              sx={{
                padding: "3%",
                overflow: "hidden",
                width: "84%",
                backgroundColor: "#ADD8E6",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontSize: "2rem",
                  fontWeight: "600",
                  fontFamily: "sans-serif",
                }}
              >
                {p.postProfile}
              </Typography>

              <Typography
                sx={{
                  color: "#585858",
                  marginTop: "2%",
                  fontFamily: "cursive",
                }}
              >
                Description: {p.postDesc}
              </Typography>

              <br />

              <Typography variant="h6">
                Experience: {p.reqExp} years
              </Typography>

              <Typography gutterBottom>
                Skills:
              </Typography>

              {(p.techStack || []).map((s, i) => (
                <Typography gutterBottom key={i}>
                  {s}
                </Typography>
              ))}

              <DeleteIcon
                sx={{ cursor: "pointer", marginRight: "10px" }}
                onClick={() => handleDelete(p.postID)}
              />

              <EditIcon
                sx={{ cursor: "pointer" }}
                onClick={() => handleEdit(p.postID)}
              />
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default Search;