import { Router } from "express";
import Deck from "../models/deck";

const decks_router = Router()

decks_router.get('/', async (_, res) => {

  const decks = await Deck.findAll()
  // const origin = req.header('origin')
  // res.header('Access-Control-Allow-Origin', origin )
  // res.header('Access-Control-Allow-Methods', 'GET' )

  return res.send(decks)
})

export default decks_router
