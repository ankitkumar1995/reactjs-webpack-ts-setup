import React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

const ContactForm = () => {
  return (
    <Card sx={{ width: 400, margin: "50px auto", padding: 2 }} elevation={4}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Contact Form
        </Typography>

        <TextField
          fullWidth
          label="Your Name"
          variant="outlined"
          margin="normal"
        />

        <TextField fullWidth label="Email" variant="outlined" margin="normal" />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ marginTop: 2 }}
        >
          Submit
        </Button>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
