package com.example.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "predictions")
public class Prediction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String symbol;
    
    private LocalDate targetDate;
    
    private Double predictedPrice;
    
    private String modelUsed; // e.g., "Linear Regression", "LSTM"
    
    private LocalDate predictionMadeAt;
}
