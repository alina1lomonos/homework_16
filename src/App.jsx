import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

function App() {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            My Material UI App
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 5, textAlign: "left" }}>
        <Typography variant="h4" gutterBottom>
          Добро пожаловать в наше приложение!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Нажмите кнопку ниже, чтобы увидеть диалоговое окно.
        </Typography>
        <Button variant="contained" onClick={handleClickOpen}>
          Открыть диалоговое окно
        </Button>
      </Container>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Использовать Material UI?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Это пример простого диалогового окна, созданного с помощью
            компонентов Material UI Вы можете добавить сюда любой контент или
            действия.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Отмена</Button>
          <Button onClick={handleClose}>Согласен</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default App;
