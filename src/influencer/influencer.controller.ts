import { Controller,Get, Post, Body, BadRequestException, Param  } from '@nestjs/common';
import { InfluencerService } from './influencer.service'; 
import { Influencer } from 'src/schemas/influencer.schema';
import { InfluencerRegistrationDto } from '../dtos/influencer-registration.dto';
import { saveBase64Image } from 'utils/save-base64';
@Controller('influencer')
export class InfluencerController {

    constructor(private readonly influencerService: InfluencerService){}

    @Get()
    getALL(): Promise<Influencer[]>{
        return this.influencerService.findAll();
    }
    
 

    @Post()
    async create(@Body() influencer: Partial<Influencer>) : Promise<Influencer>{
        console.log('database is hit');
        console.log(Influencer);
        return this.influencerService.create(influencer as Influencer);
    }

    @Post('register')
    async register(@Body() dto: InfluencerRegistrationDto): Promise<Influencer> {
        try {
        if (dto.profilePicUrl && typeof dto.profilePicUrl === 'string') {
            const isDataUrl = dto.profilePicUrl.startsWith('data:image/');
            const isAlreadyPath = dto.profilePicUrl.startsWith('/uploads/') || dto.profilePicUrl.startsWith('http');

            if (isDataUrl) {
            try {
                const saved = saveBase64Image(dto.profilePicUrl);
                dto.profilePicUrl = saved;
            } catch (err) {
                throw new BadRequestException('Invalid profile image data');
            }
            } else if (!isAlreadyPath) {
            // Not a data URL and not a known uploads path: reject
            throw new BadRequestException('Invalid profilePicUrl format');
            }
        }

        // Normalize social handle naming (frontend might send socialhandle)
        if (!dto.socialHandle && (dto as any).socialhandle) {
            dto.socialHandle = (dto as any).socialhandle;
        }

        return this.influencerService.register(dto);
        } catch (err) {
        // Let Nest convert exceptions to HTTP responses
        throw err;
        }
    }

}

