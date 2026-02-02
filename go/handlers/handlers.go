package handlers

import "github.com/gin-gonic/gin"

// HelloWorld returns a hello world message
func HelloWorld(c *gin.Context) {
	c.JSON(200, gin.H{"message": "Hello, World!"})
}
