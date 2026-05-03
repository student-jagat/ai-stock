package com.example.backend.controller;

import com.example.backend.model.Prediction;
import com.example.backend.model.StockPrice;
import com.example.backend.service.PredictService;
import com.example.backend.service.StockService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // For development
public class StockController {

    @Autowired
    private StockService stockService;

    @Autowired
    private PredictService predictService;

    @GetMapping("/stocks/{symbol}/history")
    public List<StockPrice> getHistory(@PathVariable String symbol) {
        return stockService.getHistoricalData(symbol);
    }

    @PostMapping("/stocks/{symbol}/predict")
    public List<Prediction> predict(@PathVariable String symbol) {
        return predictService.generatePrediction(symbol);
    }

    @GetMapping("/predictions/{symbol}")
    public List<Prediction> getPredictions(@PathVariable String symbol) {
        return predictService.getPredictions(symbol);
    }

    @GetMapping("/stocks/search")
    public String search(@RequestParam String q) {
        // Placeholder for search functionality
        return "Searching for: " + q;
    }
}
