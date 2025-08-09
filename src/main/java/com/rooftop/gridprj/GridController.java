package com.rooftop.gridprj;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.rooftop.gridprj.entity.TestUser;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;

@Slf4j
@Controller
public class GridController {

    private final TestUserRepository testUserRepository;

    private final ObjectMapper mapper = new ObjectMapper();

    public GridController(TestUserRepository testUserRepository) {
        this.testUserRepository = testUserRepository;
    }

    @GetMapping("/")
    public String index() {
        return "redirect:/editWhiteGrid";
    }

    @GetMapping("/editWhiteGrid")
    public String editWhiteGrid(Model model) {
        log.debug("grid1 :: {}", model);

        model.addAttribute("title", "그리드 페이지");
        model.addAttribute("contentTemplate", "editWhiteGrid");

        log.debug("grid2 :: {}", model);
        return "layout";
    }

    @GetMapping("/viewWhiteGrid")
    public String viewWhiteGrid(Model model) {
        log.debug("grid1 :: {}", model);

        model.addAttribute("title", "그리드 페이지");
        model.addAttribute("contentTemplate", "viewWhiteGrid");

        log.debug("grid2 :: {}", model);
        return "layout";
    }

    @GetMapping("/editDarkGrid")
    public String editDarkGrid(Model model) {
        log.debug("grid1 :: {}", model);

        model.addAttribute("title", "그리드 페이지");
        model.addAttribute("contentTemplate", "editDarkGrid");

        log.debug("grid2 :: {}", model);
        return "layout";
    }

    @GetMapping("/viewDarkGrid")
    public String viewDarkGrid(Model model) {
        log.debug("grid1 :: {}", model);

        model.addAttribute("title", "그리드 페이지");
        model.addAttribute("contentTemplate", "viewDarkGrid");

        log.debug("grid2 :: {}", model);
        return "layout";
    }

    @GetMapping("/gridData")
    @ResponseBody
    public List<TestUser> gridData(Model model) {
        log.debug("grid2 :: {}", model);

        List<TestUser> userList = testUserRepository.findAll();
        model.addAttribute("users", userList);

        return userList;
    }

    @GetMapping(value = "/api/sample", produces = "application/json")
    public ResponseEntity<?> getSampleData() {
        try (InputStream is = new ClassPathResource("data/sample_users.json").getInputStream()) { // ← 슬래시 없음
            List<Map<String, Object>> data =
                    mapper.readValue(is, new TypeReference<List<Map<String, Object>>>() {});
            return ResponseEntity.ok(data);
        } catch (Exception e) {
            // 원인 파악용 메시지
            return ResponseEntity.internalServerError().body(Map.of(
                    "error", "failed to read sample.json",
                    "message", e.getMessage()
            ));
        }
    }

    @PostMapping("/fileUpload")
    @ResponseBody
    public String uploadFile(@RequestParam("file") MultipartFile file) throws IOException {
        String uploadDir = "C:/cfms/upload/TB_OGTWR";
        String filename = file.getOriginalFilename();
        Path savePath = Paths.get(uploadDir, filename);
        Files.createDirectories(savePath.getParent());
        file.transferTo(savePath.toFile());
        return "업로드 성공: " + filename;
    }

}
