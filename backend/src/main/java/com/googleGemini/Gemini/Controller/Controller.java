package com.googleGemini.Gemini.Controller;

import com.googleGemini.Gemini.Service.Geminiservice;
import com.googleGemini.Gemini.StructureReq.StructureRequest;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("Gemini")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class Controller {
    private final Geminiservice service;

    @PostMapping("/process")
    public ResponseEntity<String> processContent(@RequestBody StructureRequest request){
        String result = service.process(request);
        return ResponseEntity.ok(result);
    }
}
